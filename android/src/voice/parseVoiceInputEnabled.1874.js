// Metro 1874 · parseVoiceInputEnabled
module.exports = function(H) {
  // F1875
  function make1875(env) {
    return H.capture(function module1874(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make13067(scope);
      const fn_parseVoiceInputEnabled = make13070(scope);
      scope[10] = fn_parseVoiceInputEnabled;
      scope[11] = make13072(scope);
      scope[12] = make13074(scope);
      scope[17] = make13077(scope);
      scope[22] = make13085(scope);
      const fn_parseVoiceDeviceId = make13088(void 0);
      scope[23] = fn_parseVoiceDeviceId;
      scope[24] = make13090(scope);
      scope[25] = make13092(scope);
      scope[31] = make13093(scope);
      const fn_parseVoiceMode = make13096(scope);
      scope[32] = fn_parseVoiceMode;
      scope[33] = make13098(scope);
      scope[34] = make13100(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VOICE_CAPABILITY_TTL_MS = void 0;
      exports.VOICE_DEVICE_KEY = void 0;
      exports.VOICE_INPUT_DEFAULT_ENABLED = void 0;
      exports.VOICE_INPUT_ENABLED_KEY = void 0;
      exports.VOICE_MODE_DEFAULT = void 0;
      exports.VOICE_MODE_KEY = void 0;
      exports.getVoiceAvailability = make13075(scope);
      exports.getVoiceDeviceId = make13086(scope);
      exports.getVoiceInputEnabled = make13068(scope);
      exports.getVoiceMode = make13094(scope);
      exports.loadVoiceDeviceId = make13089(scope);
      exports.loadVoiceInputEnabled = make13071(scope);
      exports.loadVoiceMode = make13097(scope);
      exports.noteVoiceCapabilities = make13079(scope);
      exports.notifyVoiceAvailabilityChanged = make13078(scope);
      exports.parseVoiceDeviceId = fn_parseVoiceDeviceId;
      exports.parseVoiceInputEnabled = fn_parseVoiceInputEnabled;
      exports.parseVoiceMode = fn_parseVoiceMode;
      exports.publishVoiceAvailability = make13081(scope);
      exports.rememberVoiceCapabilities = make13080(scope);
      exports.resetVoiceCapabilities = make13084(scope);
      exports.setVoiceDeviceId = make13091(scope);
      exports.setVoiceInputEnabled = make13073(scope);
      exports.setVoiceMode = make13099(scope);
      exports.subscribeVoiceAvailability = make13076(scope);
      exports.subscribeVoiceDevice = make13087(scope);
      exports.subscribeVoiceInputEnabled = make13069(scope);
      exports.subscribeVoiceMode = make13095(scope);
      exports.voiceCapabilityCache = make13082(scope);
      exports.voiceCapabilityFresh = make13083(scope);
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
      exports.VOICE_INPUT_ENABLED_KEY = "dsh.ui.voiceInput.enabled.v1";
      scope[4] = "dsh.ui.voiceInput.enabled.v1";
      exports.VOICE_INPUT_DEFAULT_ENABLED = true;
      scope[5] = true;
      scope[6] = true;
      scope[7] = false;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[8] = value9;
      exports.VOICE_CAPABILITY_TTL_MS = 300000;
      scope[13] = 300000;
      const global_Map = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[14] = value11;
      const global_Set2 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[15] = value13;
      const value14 = {checked: false, available: false, deviceId: "", capabilities: null, reason: null, checkedAt: 0};
      scope[16] = value14;
      exports.VOICE_DEVICE_KEY = "dsh.ui.voice.input.device";
      scope[18] = "dsh.ui.voice.input.device";
      scope[19] = "";
      scope[20] = false;
      const global_Set3 = H.globalValue("Set");
      const value15 = Reflect.construct(global_Set3, []);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[21] = value16;
      exports.VOICE_MODE_KEY = "dsh.ui.voice.input.mode";
      scope[26] = "dsh.ui.voice.input.mode";
      exports.VOICE_MODE_DEFAULT = "auto";
      scope[27] = "auto";
      scope[28] = "auto";
      scope[29] = false;
      const global_Set4 = H.globalValue("Set");
      const value17 = Reflect.construct(global_Set4, []);
      const value18 = H.isObject(value17) ? value17 : void 0;
      scope[30] = value18;
      return void 0;
    }, env);
  }

  // F13067 · emitEnabled
  function make13067(env) {
    return H.capture(function emitEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[8];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F13068 · getVoiceInputEnabled
  function make13068(env) {
    return H.capture(function getVoiceInputEnabled() {
      var r0, r1;
      r0 = false;
      return r0;
    }, env);
  }

  // F13069 · subscribeVoiceInputEnabled
  function make13069(env) {
    return H.capture(function subscribeVoiceInputEnabled(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24176(scope);
    }, env);
  }

  // F13070 · parseVoiceInputEnabled
  function make13070(env) {
    return H.capture(function parseVoiceInputEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = null;
      if (!(r2 === r0)) {
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = "false";
        r0 = r2 !== r1;
        return r0;
      }
      r1 = env;
      r0 = r1[5];
      return r0;
    }, env);
  }

  // F13071 · loadVoiceInputEnabled
  function make13071(env) {
    return H.capture(function loadVoiceInputEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F13072 · _loadVoiceInputEnabled
  function make13072(env) {
    return H.capture(function _loadVoiceInputEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24177(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F13073 · setVoiceInputEnabled
  function make13073(env) {
    return H.capture(function setVoiceInputEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F13074 · _setVoiceInputEnabled
  function make13074(env) {
    return H.capture(function _setVoiceInputEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24178(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F13075 · getVoiceAvailability
  function make13075(env) {
    return H.capture(function getVoiceAvailability() {
      return env[16];
    }, env);
  }

  // F13076 · subscribeVoiceAvailability
  function make13076(env) {
    return H.capture(function subscribeVoiceAvailability(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[15];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24179(scope);
    }, env);
  }

  // F13077 · emitAvailability
  function make13077(env) {
    return H.capture(function emitAvailability() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = globalThis;
              r4 = H.globalValue("Array");
              r2 = r4.from;
              r1 = env;
              r1 = r1[15];
              r4 = Reflect.apply(r2, r4, [r1]);
              r1 = r4;
              r2 = H.begin(r1);
            case 35:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 72; continue; }
              handler = 65;
              r3 = r4;
              handler = 61;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 63; continue;
            case 61:
              handler = 65;
              r4 = caught;
            case 63:
              handler = 65;
              block = 35; continue;
            case 65:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 72:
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

  // F13078 · notifyVoiceAvailabilityChanged
  function make13078(env) {
    return H.capture(function notifyVoiceAvailabilityChanged() {
      const value = env[17];
      value();
      return void 0;
    }, env);
  }

  // F13079 · noteVoiceCapabilities
  function make13079(env) {
    return H.capture(function noteVoiceCapabilities(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = null;
      }
      if (!(!(r4 === r0))) {
        r4 = null;
      }
      r2 = env;
      r6 = arg1;
      r8 = arg2;
      r5 = r2[14];
      r7 = r5.set;
      r3 = {deviceId: null, capabilities: null, reason: null, checkedAt: null};
      r3.deviceId = r6;
      r3.capabilities = r8;
      r3.reason = r4;
      r4 = globalThis;
      r9 = H.globalValue("Date");
      r8 = r9.now;
      r8 = Reflect.apply(r8, r9, []);
      r3.checkedAt = r8;
      r3 = Reflect.apply(r7, r5, [r6, r3]);
      r3 = r5.get;
      r5 = Reflect.apply(r3, r5, [r6]);
      if (!(r5)) {
        r5 = null;
      }
      r7 = false;
      if (r5) {
        r3 = r5.reason;
        r1 = null;
        r3 = r3 === r1;
        if (r3) {
          r9 = r2[0];
          r8 = r2[1];
          r8 = r8[3];
          r8 = Reflect.apply(r9, r0, [r8]);
          r9 = r8.capabilitiesUsable;
          r8 = r5.capabilities;
          r3 = Reflect.apply(r9, r0, [r8]);
        }
        r7 = r3;
      }
      r3 = {checked: true, available: null, deviceId: null, capabilities: null, reason: null, checkedAt: null};
      r3.available = r7;
      r3.deviceId = r6;
      r6 = null;
      if (r5) {
        r6 = r5.capabilities;
      }
      r3.capabilities = r6;
      r6 = "error";
      if (r5) {
        r6 = r5.reason;
      }
      r3.reason = r6;
      if (!(r5)) {
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r4 = Reflect.apply(r4, r6, []);
      } else {
        r4 = r5.checkedAt;
      }
      r3.checkedAt = r4;
      r2[16] = r3;
      r2 = r2[17];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F13080 · rememberVoiceCapabilities
  function make13080(env) {
    return H.capture(function rememberVoiceCapabilities(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = null;
      }
      r2 = env;
      r5 = arg1;
      r7 = arg2;
      r4 = r2[14];
      r3 = r4.set;
      r2 = {deviceId: null, capabilities: null, reason: null, checkedAt: null};
      r2.deviceId = r5;
      r2.capabilities = r7;
      r2.reason = r6;
      r6 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r2.checkedAt = r6;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r0;
    }, env);
  }

  // F13081 · publishVoiceAvailability
  function make13081(env) {
    return H.capture(function publishVoiceAvailability(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = arg1;
      r5 = r2[14];
      r3 = r5.get;
      r5 = Reflect.apply(r3, r5, [r4]);
      if (!(r5)) {
        r5 = null;
      }
      r6 = false;
      if (r5) {
        r3 = r5.reason;
        r0 = null;
        r3 = r3 === r0;
        if (r3) {
          r8 = r2[0];
          r7 = r2[1];
          r7 = r7[3];
          r0 = void 0;
          r7 = Reflect.apply(r8, r0, [r7]);
          r8 = r7.capabilitiesUsable;
          r7 = r5.capabilities;
          r3 = Reflect.apply(r8, r0, [r7]);
        }
        r6 = r3;
      }
      r3 = {checked: true, available: null, deviceId: null, capabilities: null, reason: null, checkedAt: null};
      r3.available = r6;
      r3.deviceId = r4;
      r4 = null;
      if (r5) {
        r4 = r5.capabilities;
      }
      r3.capabilities = r4;
      r4 = "error";
      if (r5) {
        r4 = r5.reason;
      }
      r3.reason = r4;
      if (!(r5)) {
        r4 = globalThis;
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r4 = Reflect.apply(r4, r6, []);
      } else {
        r4 = r5.checkedAt;
      }
      r3.checkedAt = r4;
      r2[16] = r3;
      r2 = r2[17];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F13082 · voiceCapabilityCache
  function make13082(env) {
    return H.capture(function voiceCapabilityCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[14];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F13083 · voiceCapabilityFresh
  function make13083(env) {
    return H.capture(function voiceCapabilityFresh(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r4 = Reflect.apply(r2, r3, []);
      }
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r3 = env;
        r2 = r2.checkedAt;
        r2 = r4 - r2;
        r1 = r3[13];
        r0 = r2 <= r1;
      }
      return r0;
    }, env);
  }

  // F13084 · resetVoiceCapabilities
  function make13084(env) {
    return H.capture(function resetVoiceCapabilities() {
      const value = env[14];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = {checked: false, available: false, deviceId: "", capabilities: null, reason: null, checkedAt: 0};
      env[16] = value2;
      const value3 = env[17];
      value3();
      return void 0;
    }, env);
  }

  // F13085 · emitDevice
  function make13085(env) {
    return H.capture(function emitDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[21];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F13086 · getVoiceDeviceId
  function make13086(env) {
    return H.capture(function getVoiceDeviceId() {
      return env[19];
    }, env);
  }

  // F13087 · subscribeVoiceDevice
  function make13087(env) {
    return H.capture(function subscribeVoiceDevice(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[21];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24180(scope);
    }, env);
  }

  // F13088 · parseVoiceDeviceId
  function make13088(env) {
    return H.capture(function parseVoiceDeviceId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r1 = Reflect.apply(r0, r1, []);
        r2 = new RegExp("^[A-Za-z0-9_-]{1,64}$", "");
        r0 = r2.test;
        r2 = Reflect.apply(r0, r2, [r1]);
        r0 = "";
        if (r2) {
          r0 = r1;
        }
        return r0;
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F13089 · loadVoiceDeviceId
  function make13089(env) {
    return H.capture(function loadVoiceDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F13090 · _loadVoiceDeviceId
  function make13090(env) {
    return H.capture(function _loadVoiceDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24181(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F13091 · setVoiceDeviceId
  function make13091(env) {
    return H.capture(function setVoiceDeviceId(arg1) {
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

  // F13092 · _setVoiceDeviceId
  function make13092(env) {
    return H.capture(function _setVoiceDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24182(r4);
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

  // F13093 · emitMode
  function make13093(env) {
    return H.capture(function emitMode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[30];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F13094 · getVoiceMode
  function make13094(env) {
    return H.capture(function getVoiceMode() {
      return env[28];
    }, env);
  }

  // F13095 · subscribeVoiceMode
  function make13095(env) {
    return H.capture(function subscribeVoiceMode(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[30];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24183(scope);
    }, env);
  }

  // F13096 · parseVoiceMode
  function make13096(env) {
    return H.capture(function parseVoiceMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = arg1;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r1 = Reflect.apply(r0, r1, []);
      r0 = r1.toLowerCase;
      r2 = Reflect.apply(r0, r1, []);
      r1 = "online";
      r0 = r2;
      if (!(r2 === r1)) {
        r1 = "offline";
        r0 = r2;
        if (!(r2 === r1)) {
          r1 = "auto";
          r0 = r2;
          if (!(r0 === r1)) {
            r1 = env;
            r0 = r1[27];
          }
        }
      }
      return r0;
    }, env);
  }

  // F13097 · loadVoiceMode
  function make13097(env) {
    return H.capture(function loadVoiceMode() {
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

  // F13098 · _loadVoiceMode
  function make13098(env) {
    return H.capture(function _loadVoiceMode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24184(r4);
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

  // F13099 · setVoiceMode
  function make13099(env) {
    return H.capture(function setVoiceMode(arg1) {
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

  // F13100 · _setVoiceMode
  function make13100(env) {
    return H.capture(function _setVoiceMode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24185(r4);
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

  // F24176
  function make24176(env) {
    return H.capture(function fn24176() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24177
  function make24177(env) {
    return H.capture(function fn24177() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32594(scope));
    }, env);
  }

  // F24178
  function make24178(env) {
    return H.capture(function fn24178(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make32595(scope));
    }, env);
  }

  // F24179
  function make24179(env) {
    return H.capture(function fn24179() {
      const get_p = env.p;
      const value = get_p[15];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24180
  function make24180(env) {
    return H.capture(function fn24180() {
      const get_p = env.p;
      const value = get_p[21];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24181
  function make24181(env) {
    return H.capture(function fn24181() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32596(scope));
    }, env);
  }

  // F24182
  function make24182(env) {
    return H.capture(function fn24182(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make32597(scope));
    }, env);
  }

  // F24183
  function make24183(env) {
    return H.capture(function fn24183() {
      const get_p = env.p;
      const value = get_p[30];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24184
  function make24184(env) {
    return H.capture(function fn24184() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32598(scope));
    }, env);
  }

  // F24185
  function make24185(env) {
    return H.capture(function fn24185(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make32599(scope));
    }, env);
  }

  // F32594 · ?anon_0_
  function make32594(env) {
    return H.capture(function fn32594() {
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
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 329; continue; }
            case 49:
              handler = 301;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 192; continue; }
              if (r5 === r6) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r11 = r1[0];
              r6 = r1[1];
              r11[0] = r0;
              r12 = r6[7];
              if (r12) { block = 123; continue; }
              r12 = r6[10];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r8, [r11]);
              r6[6] = r11;
              r6 = r6[9];
              r6 = Reflect.apply(r6, r8, []);
            case 123:
              handler = 301;
              r1[2] = r10;
              block = 165; continue;
            case 129:
              handler = 301;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 152:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 301;
              r1[2] = r10;
            case 165:
              handler = 301;
              r6 = r1[1];
              r11 = r6[6];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 192:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[4];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 273:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 301:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 320; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 320:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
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

  // F32595 · ?anon_0_
  function make32595(env) {
    return H.capture(function fn32595(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 362; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = true;
              r11 = void 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = false;
              if (r6 === r7) { block = 328; continue; }
            case 55:
              handler = 300;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r13 === r6) { block = 143; continue; }
              if (r5 === r6) { block = 120; continue; }
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 88; continue; }
              r1[3] = r13;
              block = 124; continue;
            case 88:
              handler = 300;
              r1[3] = r13;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 111:
              handler = 300;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 120:
              handler = 300;
              r1[3] = r13;
            case 124:
              handler = 300;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 143:
              handler = 300;
              if (r3 === r5) { block = 291; continue; }
              if (r3 === r4) { block = 272; continue; }
              r6 = r1[0];
              r17 = r6 !== r8;
              r6 = r9[6];
              if (r6 === r17) { block = 253; continue; }
              r9[7] = r12;
              r9[6] = r17;
              r6 = r9[9];
              r6 = Reflect.apply(r6, r11, []);
              r1[3] = r5;
              r6 = r9[3];
              r16 = r6.default;
              r15 = r16.setItem;
              r14 = r9[4];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r11, [r17]);
              r14 = Reflect.apply(r15, r16, [r14, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 253:
              handler = 300;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 272:
              handler = 300;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 291:
              handler = 300;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 300:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 319; continue; }
              r1[2] = r5;
              block = 55; continue;
            case 319:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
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
              r1[1] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32596 · ?anon_0_
  function make32596(env) {
    return H.capture(function fn32596() {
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
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 329; continue; }
            case 49:
              handler = 301;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 192; continue; }
              if (r5 === r6) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r11 = r1[0];
              r6 = r1[1];
              r11[0] = r0;
              r12 = r6[20];
              if (r12) { block = 123; continue; }
              r12 = r6[23];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r8, [r11]);
              r6[19] = r11;
              r6 = r6[22];
              r6 = Reflect.apply(r6, r8, []);
            case 123:
              handler = 301;
              r1[2] = r10;
              block = 165; continue;
            case 129:
              handler = 301;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 152:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 301;
              r1[2] = r10;
            case 165:
              handler = 301;
              r6 = r1[1];
              r11 = r6[19];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 192:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[18];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 273:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 301:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 320; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 320:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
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

  // F32597 · ?anon_0_
  function make32597(env) {
    return H.capture(function fn32597(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = true;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 318; continue; }
            case 51:
              handler = 290;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 290;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 290;
              r1[3] = r11;
            case 120:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 290;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 262; continue; }
              r12 = r1[0];
              r6 = r8[23];
              r14 = Reflect.apply(r6, r9, [r12]);
              r6 = r8[19];
              if (r6 === r14) { block = 243; continue; }
              r8[20] = r10;
              r8[19] = r14;
              r6 = r8[22];
              r6 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r6 = r8[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r6 = r8[18];
              r12 = Reflect.apply(r12, r13, [r6, r14]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 243:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 262:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 281:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 290:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 309; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 309:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 318:
              handler = -1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32598 · ?anon_0_
  function make32598(env) {
    return H.capture(function fn32598() {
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
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 329; continue; }
            case 49:
              handler = 301;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 192; continue; }
              if (r5 === r6) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r11 = r1[0];
              r6 = r1[1];
              r11[0] = r0;
              r12 = r6[29];
              if (r12) { block = 123; continue; }
              r12 = r6[32];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r8, [r11]);
              r6[28] = r11;
              r6 = r6[31];
              r6 = Reflect.apply(r6, r8, []);
            case 123:
              handler = 301;
              r1[2] = r10;
              block = 165; continue;
            case 129:
              handler = 301;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 152:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 301;
              r1[2] = r10;
            case 165:
              handler = 301;
              r6 = r1[1];
              r11 = r6[28];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 192:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[26];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 273:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 301:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 320; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 320:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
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

  // F32599 · ?anon_0_
  function make32599(env) {
    return H.capture(function fn32599(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = true;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 318; continue; }
            case 51:
              handler = 290;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 290;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 290;
              r1[3] = r11;
            case 120:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 290;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 262; continue; }
              r12 = r1[0];
              r6 = r8[32];
              r14 = Reflect.apply(r6, r9, [r12]);
              r6 = r8[28];
              if (r6 === r14) { block = 243; continue; }
              r8[29] = r10;
              r8[28] = r14;
              r6 = r8[31];
              r6 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r6 = r8[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r6 = r8[26];
              r12 = Reflect.apply(r12, r13, [r6, r14]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 243:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 262:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 281:
              handler = 290;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 290:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 309; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 309:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 318:
              handler = -1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make1875(void 0);
};
