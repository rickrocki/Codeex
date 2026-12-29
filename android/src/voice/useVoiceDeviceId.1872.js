// Metro 1872 · useVoiceDeviceId
module.exports = function(H) {
  // F1873
  function make1873(env) {
    return H.capture(function module1872(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useVoiceDeviceId = make13014(scope);
      exports.useVoiceInputAvailability = make13013(scope);
      exports.useVoiceInputEnabled = make13012(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F13012 · useVoiceInputEnabled
  function make13012(env) {
    return H.capture(function useVoiceInputEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = false;
      return r0;
    }, env);
  }

  // F13013 · useVoiceInputAvailability
  function make13013(env) {
    return H.capture(function useVoiceInputAvailability() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_subscribeVoiceAvailability = value5.subscribeVoiceAvailability;
      const value6 = value3[2];
      const value7 = value2(value6);
      const get_getVoiceAvailability = value7.getVoiceAvailability;
      const value8 = value3[2];
      const value9 = value2(value8);
      const get_getVoiceAvailability2 = value9.getVoiceAvailability;
      return get_useSyncExternalStore(get_subscribeVoiceAvailability, get_getVoiceAvailability, get_getVoiceAvailability2);
    }, env);
  }

  // F13014 · useVoiceDeviceId
  function make13014(env) {
    return H.capture(function useVoiceDeviceId() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_subscribeVoiceDevice = value5.subscribeVoiceDevice;
      const value6 = value3[2];
      const value7 = value2(value6);
      const get_getVoiceDeviceId = value7.getVoiceDeviceId;
      const value8 = value3[2];
      const value9 = value2(value8);
      const get_getVoiceDeviceId2 = value9.getVoiceDeviceId;
      return get_useSyncExternalStore(get_subscribeVoiceDevice, get_getVoiceDeviceId, get_getVoiceDeviceId2);
    }, env);
  }

  return make1873(void 0);
};
