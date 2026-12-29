// Metro 1458 · setGenericPassword
module.exports = function(H) {
  // F1459
  function make1459(env) {
    return H.capture(function module1458(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const fn_setGenericPassword = make10384(scope);
      const fn_getGenericPassword = make10385(scope);
      const fn_hasGenericPassword = make10386(scope);
      const fn_resetGenericPassword = make10387(scope);
      const fn_getAllGenericPasswordServices = make10388(scope);
      const fn_getAllInternetCredentialServers = make10389(scope);
      const fn_hasInternetCredentials = make10390(scope);
      const fn_setInternetCredentials = make10391(scope);
      const fn_getInternetCredentials = make10392(scope);
      const fn_resetInternetCredentials = make10393(scope);
      const fn_getSupportedBiometryType = make10394(scope);
      const fn_requestSharedWebCredentials = make10395(void 0);
      const fn_setSharedWebCredentials = make10396(void 0);
      const fn_canImplyAuthentication = make10397(scope);
      const fn_getSecurityLevel = make10398(scope);
      const fn_isPasscodeAuthAvailable = make10399(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {setGenericPassword: true, getGenericPassword: true, hasGenericPassword: true, resetGenericPassword: true, getAllGenericPasswordServices: true, getAllInternetCredentialServers: true, hasInternetCredentials: true, setInternetCredentials: true, getInternetCredentials: true, resetInternetCredentials: true, getSupportedBiometryType: true, requestSharedWebCredentials: true, setSharedWebCredentials: true, canImplyAuthentication: true, getSecurityLevel: true, isPasscodeAuthAvailable: true};
      scope[3] = value2;
      exports.canImplyAuthentication = fn_canImplyAuthentication;
      exports.default = void 0;
      exports.getAllGenericPasswordServices = fn_getAllGenericPasswordServices;
      exports.getAllInternetCredentialServers = fn_getAllInternetCredentialServers;
      exports.getGenericPassword = fn_getGenericPassword;
      exports.getInternetCredentials = fn_getInternetCredentials;
      exports.getSecurityLevel = fn_getSecurityLevel;
      exports.getSupportedBiometryType = fn_getSupportedBiometryType;
      exports.hasGenericPassword = fn_hasGenericPassword;
      exports.hasInternetCredentials = fn_hasInternetCredentials;
      exports.isPasscodeAuthAvailable = fn_isPasscodeAuthAvailable;
      exports.requestSharedWebCredentials = fn_requestSharedWebCredentials;
      exports.resetGenericPassword = fn_resetGenericPassword;
      exports.resetInternetCredentials = fn_resetInternetCredentials;
      exports.setGenericPassword = fn_setGenericPassword;
      exports.setInternetCredentials = fn_setInternetCredentials;
      exports.setSharedWebCredentials = fn_setSharedWebCredentials;
      const value3 = dependencies[0];
      metroRequire(value3);
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const value5 = Reflect.apply(get_keys, global_Object2, [imported]);
      const get_forEach = value5.forEach;
      const value6 = make10400(scope);
      Reflect.apply(get_forEach, value5, [value6]);
      const value7 = dependencies[2];
      const imported2 = metroRequire(value7);
      const get_default = imported2.default;
      const value8 = dependencies[3];
      const imported3 = metroRequire(value8);
      const value9 = Reflect.apply(get_default, imported2, [imported3]);
      scope[4] = value9;
      const global_Object3 = H.globalValue("Object");
      const get_keys2 = global_Object3.keys;
      const value10 = dependencies[4];
      const imported4 = metroRequire(value10);
      const value11 = Reflect.apply(get_keys2, global_Object3, [imported4]);
      const get_forEach2 = value11.forEach;
      const value12 = make10401(scope);
      Reflect.apply(get_forEach2, value11, [value12]);
      const value13 = {SECURITY_LEVEL: null, ACCESSIBLE: null, ACCESS_CONTROL: null, AUTHENTICATION_TYPE: null, BIOMETRY_TYPE: null, STORAGE_TYPE: null, ERROR_CODE: null, getSecurityLevel: null, canImplyAuthentication: null, getSupportedBiometryType: null, setInternetCredentials: null, isPasscodeAuthAvailable: null, getInternetCredentials: null, hasInternetCredentials: null, resetInternetCredentials: null, setGenericPassword: null, getGenericPassword: null, hasGenericPassword: null, getAllGenericPasswordServices: null, getAllInternetCredentialServers: null, resetGenericPassword: null, requestSharedWebCredentials: null, setSharedWebCredentials: null};
      const value14 = dependencies[1];
      const imported5 = metroRequire(value14);
      const get_SECURITY_LEVEL = imported5.SECURITY_LEVEL;
      value13.SECURITY_LEVEL = get_SECURITY_LEVEL;
      const value15 = dependencies[1];
      const imported6 = metroRequire(value15);
      const get_ACCESSIBLE = imported6.ACCESSIBLE;
      value13.ACCESSIBLE = get_ACCESSIBLE;
      const value16 = dependencies[1];
      const imported7 = metroRequire(value16);
      const get_ACCESS_CONTROL = imported7.ACCESS_CONTROL;
      value13.ACCESS_CONTROL = get_ACCESS_CONTROL;
      const value17 = dependencies[1];
      const imported8 = metroRequire(value17);
      const get_AUTHENTICATION_TYPE = imported8.AUTHENTICATION_TYPE;
      value13.AUTHENTICATION_TYPE = get_AUTHENTICATION_TYPE;
      const value18 = dependencies[1];
      const imported9 = metroRequire(value18);
      const get_BIOMETRY_TYPE = imported9.BIOMETRY_TYPE;
      value13.BIOMETRY_TYPE = get_BIOMETRY_TYPE;
      const value19 = dependencies[1];
      const imported10 = metroRequire(value19);
      const get_STORAGE_TYPE = imported10.STORAGE_TYPE;
      value13.STORAGE_TYPE = get_STORAGE_TYPE;
      const value20 = dependencies[1];
      const imported11 = metroRequire(value20);
      const get_ERROR_CODE = imported11.ERROR_CODE;
      value13.ERROR_CODE = get_ERROR_CODE;
      value13.getSecurityLevel = fn_getSecurityLevel;
      value13.canImplyAuthentication = fn_canImplyAuthentication;
      value13.getSupportedBiometryType = fn_getSupportedBiometryType;
      value13.setInternetCredentials = fn_setInternetCredentials;
      value13.isPasscodeAuthAvailable = fn_isPasscodeAuthAvailable;
      value13.getInternetCredentials = fn_getInternetCredentials;
      value13.hasInternetCredentials = fn_hasInternetCredentials;
      value13.resetInternetCredentials = fn_resetInternetCredentials;
      value13.setGenericPassword = fn_setGenericPassword;
      value13.getGenericPassword = fn_getGenericPassword;
      value13.hasGenericPassword = fn_hasGenericPassword;
      value13.getAllGenericPasswordServices = fn_getAllGenericPasswordServices;
      value13.getAllInternetCredentialServers = fn_getAllInternetCredentialServers;
      value13.resetGenericPassword = fn_resetGenericPassword;
      value13.requestSharedWebCredentials = fn_requestSharedWebCredentials;
      value13.setSharedWebCredentials = fn_setSharedWebCredentials;
      exports.default = value13;
      return void 0;
    }, env);
  }

  // F10384 · setGenericPassword
  function make10384(env) {
    return H.capture(function setGenericPassword(arg1, arg2, arg3) {
      const value = env[4];
      const get_default = value.default;
      const get_setGenericPasswordForOptions = get_default.setGenericPasswordForOptions;
      const value2 = env[0];
      const value3 = env[2];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_normalizeAuthPrompt = value5.normalizeAuthPrompt;
      const value6 = get_normalizeAuthPrompt(arg3);
      return Reflect.apply(get_setGenericPasswordForOptions, get_default, [value6, arg1, arg2]);
    }, env);
  }

  // F10385 · getGenericPassword
  function make10385(env) {
    return H.capture(function getGenericPassword(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_getGenericPasswordForOptions = get_default.getGenericPasswordForOptions;
      const value2 = env[0];
      const value3 = env[2];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_normalizeAuthPrompt = value5.normalizeAuthPrompt;
      const value6 = get_normalizeAuthPrompt(arg1);
      return Reflect.apply(get_getGenericPasswordForOptions, get_default, [value6]);
    }, env);
  }

  // F10386 · hasGenericPassword
  function make10386(env) {
    return H.capture(function hasGenericPassword(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_hasGenericPasswordForOptions = get_default.hasGenericPasswordForOptions;
      return Reflect.apply(get_hasGenericPasswordForOptions, get_default, [arg1]);
    }, env);
  }

  // F10387 · resetGenericPassword
  function make10387(env) {
    return H.capture(function resetGenericPassword(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_resetGenericPasswordForOptions = get_default.resetGenericPasswordForOptions;
      return Reflect.apply(get_resetGenericPasswordForOptions, get_default, [arg1]);
    }, env);
  }

  // F10388 · getAllGenericPasswordServices
  function make10388(env) {
    return H.capture(function getAllGenericPasswordServices(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_getAllGenericPasswordServices = get_default.getAllGenericPasswordServices;
      return Reflect.apply(get_getAllGenericPasswordServices, get_default, [arg1]);
    }, env);
  }

  // F10389 · getAllInternetCredentialServers
  function make10389(env) {
    return H.capture(function getAllInternetCredentialServers(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_getAllInternetCredentialServers = get_default.getAllInternetCredentialServers;
      return Reflect.apply(get_getAllInternetCredentialServers, get_default, [arg1]);
    }, env);
  }

  // F10390 · hasInternetCredentials
  function make10390(env) {
    return H.capture(function hasInternetCredentials(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_hasInternetCredentialsForOptions = get_default.hasInternetCredentialsForOptions;
      return Reflect.apply(get_hasInternetCredentialsForOptions, get_default, [arg1]);
    }, env);
  }

  // F10391 · setInternetCredentials
  function make10391(env) {
    return H.capture(function setInternetCredentials(arg1, arg2, arg3, arg4) {
      const value = env[4];
      const get_default = value.default;
      const get_setInternetCredentialsForServer = get_default.setInternetCredentialsForServer;
      const value2 = env[0];
      const value3 = env[2];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_normalizeAuthPrompt = value5.normalizeAuthPrompt;
      const value6 = get_normalizeAuthPrompt(arg4);
      return Reflect.apply(get_setInternetCredentialsForServer, get_default, [arg1, arg2, arg3, value6]);
    }, env);
  }

  // F10392 · getInternetCredentials
  function make10392(env) {
    return H.capture(function getInternetCredentials(arg1, arg2) {
      const value = env[4];
      const get_default = value.default;
      const get_getInternetCredentialsForServer = get_default.getInternetCredentialsForServer;
      const value2 = env[0];
      const value3 = env[2];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_normalizeAuthPrompt = value5.normalizeAuthPrompt;
      const value6 = get_normalizeAuthPrompt(arg2);
      return Reflect.apply(get_getInternetCredentialsForServer, get_default, [arg1, value6]);
    }, env);
  }

  // F10393 · resetInternetCredentials
  function make10393(env) {
    return H.capture(function resetInternetCredentials(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_resetInternetCredentialsForOptions = get_default.resetInternetCredentialsForOptions;
      return Reflect.apply(get_resetInternetCredentialsForOptions, get_default, [arg1]);
    }, env);
  }

  // F10394 · getSupportedBiometryType
  function make10394(env) {
    return H.capture(function getSupportedBiometryType() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r2 = r2.getSupportedBiometryType;
      if (!(r2)) {
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r0 = null;
        r2 = Reflect.apply(r2, r3, [r0]);
        return r2;
      }
      r2 = r1.default;
      r1 = r2.getSupportedBiometryType;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10395 · requestSharedWebCredentials
  function make10395(env) {
    return H.capture(function requestSharedWebCredentials() {
      const global_Promise = H.globalValue("Promise");
      const get_reject = global_Promise.reject;
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["requestSharedWebCredentials() is not supported on android yet"]);
      const value2 = H.isObject(value) ? value : void 0;
      return Reflect.apply(get_reject, global_Promise, [value2]);
    }, env);
  }

  // F10396 · setSharedWebCredentials
  function make10396(env) {
    return H.capture(function setSharedWebCredentials(arg1, arg2, arg3) {
      const global_Promise = H.globalValue("Promise");
      const get_reject = global_Promise.reject;
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["setSharedWebCredentials() is not supported on android yet"]);
      const value2 = H.isObject(value) ? value : void 0;
      return Reflect.apply(get_reject, global_Promise, [value2]);
    }, env);
  }

  // F10397 · canImplyAuthentication
  function make10397(env) {
    return H.capture(function canImplyAuthentication(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r2 = r2.canCheckAuthentication;
      if (!(r2)) {
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r0 = false;
        r2 = Reflect.apply(r2, r3, [r0]);
        return r2;
      }
      r3 = arg1;
      r2 = r1.default;
      r1 = r2.canCheckAuthentication;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F10398 · getSecurityLevel
  function make10398(env) {
    return H.capture(function getSecurityLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r2 = r2.getSecurityLevel;
      if (!(r2)) {
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r0 = null;
        r2 = Reflect.apply(r2, r3, [r0]);
        return r2;
      }
      r3 = arg1;
      r2 = r1.default;
      r1 = r2.getSecurityLevel;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F10399 · isPasscodeAuthAvailable
  function make10399(env) {
    return H.capture(function isPasscodeAuthAvailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r2 = r2.isPasscodeAuthAvailable;
      if (!(r2)) {
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r0 = false;
        r2 = Reflect.apply(r2, r3, [r0]);
        return r2;
      }
      r2 = r1.default;
      r1 = r2.isPasscodeAuthAvailable;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10400
  function make10400(env) {
    return H.capture(function fn10400(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[1];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22612(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10401
  function make10401(env) {
    return H.capture(function fn10401(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22613(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22612 · get
  function make22612(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22613 · get
  function make22613(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[4];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make1459(void 0);
};
