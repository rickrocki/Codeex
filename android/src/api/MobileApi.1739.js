// Metro 1739 · MobileApi
module.exports = function(H) {
  // F1740
  function make1740(env) {
    return H.capture(function module1739(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11956(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ApiError", value2]);
      exports.MobileApi = void 0;
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11957(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "takeNewSessionCacheHint", value3]);
      const value4 = {nativeUpload: null};
      value4.nativeUpload = make11958(scope);
      const value5 = dependencies[4];
      const imported = metroRequire(value5);
      const get_ApiTransport = imported.ApiTransport;
      const value6 = H.derived(make11959(scope), get_ApiTransport);
      scope[2] = value6;
      exports.MobileApi = value6;
      const global_Object4 = H.globalValue("Object");
      const get_assign = global_Object4.assign;
      const get_prototype = value6.prototype;
      const value7 = dependencies[5];
      const imported2 = metroRequire(value7);
      const get_statusDomain = imported2.statusDomain;
      const value8 = dependencies[1];
      const imported3 = metroRequire(value8);
      const get_sessionDomain = imported3.sessionDomain;
      const value9 = dependencies[6];
      const imported4 = metroRequire(value9);
      const get_agentPresetDomain = imported4.agentPresetDomain;
      const value10 = dependencies[7];
      const imported5 = metroRequire(value10);
      const get_hostSettingsDomain = imported5.hostSettingsDomain;
      const value11 = dependencies[8];
      const imported6 = metroRequire(value11);
      const get_deepSeekAccountDomain = imported6.deepSeekAccountDomain;
      const value12 = dependencies[9];
      const imported7 = metroRequire(value12);
      const get_skillsDomain = imported7.skillsDomain;
      const value13 = dependencies[10];
      const imported8 = metroRequire(value13);
      const get_credentialsDomain = imported8.credentialsDomain;
      const value14 = dependencies[11];
      const imported9 = metroRequire(value14);
      const get_subagentDomain = imported9.subagentDomain;
      const value15 = dependencies[12];
      const imported10 = metroRequire(value15);
      const get_referenceDomain = imported10.referenceDomain;
      const value16 = dependencies[13];
      const imported11 = metroRequire(value16);
      const get_pluginDomain = imported11.pluginDomain;
      const value17 = dependencies[14];
      const imported12 = metroRequire(value17);
      const get_uploadsDomain = imported12.uploadsDomain;
      const value18 = dependencies[15];
      const imported13 = metroRequire(value18);
      const get_messagingDomain = imported13.messagingDomain;
      const value19 = dependencies[16];
      const imported14 = metroRequire(value19);
      const get_modelDomain = imported14.modelDomain;
      const value20 = dependencies[17];
      const imported15 = metroRequire(value20);
      const get_statsDomain = imported15.statsDomain;
      const value21 = dependencies[18];
      const imported16 = metroRequire(value21);
      const get_workspaceDomain = imported16.workspaceDomain;
      const value22 = dependencies[19];
      const imported17 = metroRequire(value22);
      const get_scheduleDomain = imported17.scheduleDomain;
      const value23 = dependencies[20];
      const imported18 = metroRequire(value23);
      const get_gitDomain = imported18.gitDomain;
      const value24 = dependencies[21];
      const imported19 = metroRequire(value24);
      const get_channelDomain = imported19.channelDomain;
      const value25 = dependencies[22];
      const imported20 = metroRequire(value25);
      const get_modelMetaDomain = imported20.modelMetaDomain;
      const value26 = dependencies[23];
      const imported21 = metroRequire(value26);
      const get_extensionDomain = imported21.extensionDomain;
      const value27 = dependencies[24];
      const imported22 = metroRequire(value27);
      const get_syncDomain = imported22.syncDomain;
      const value28 = dependencies[25];
      const imported23 = metroRequire(value28);
      const get_deviceProfileDomain = imported23.deviceProfileDomain;
      const value29 = dependencies[26];
      const imported24 = metroRequire(value29);
      const get_networkSetupDomain = imported24.networkSetupDomain;
      Reflect.apply(get_assign, global_Object4, [get_prototype, get_statusDomain, get_sessionDomain, get_agentPresetDomain, get_hostSettingsDomain, get_deepSeekAccountDomain, get_skillsDomain, get_credentialsDomain, get_subagentDomain, get_referenceDomain, get_pluginDomain, get_uploadsDomain, get_messagingDomain, get_modelDomain, get_statsDomain, get_workspaceDomain, get_scheduleDomain, get_gitDomain, get_channelDomain, get_modelMetaDomain, get_extensionDomain, get_syncDomain, value4, get_deviceProfileDomain, get_networkSetupDomain]);
      return void 0;
    }, env);
  }

  // F11956 · get
  function make11956(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ApiError;
    }, env);
  }

  // F11957 · get
  function make11957(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.takeNewSessionCacheHint;
    }, env);
  }

  // F11958 · nativeUpload
  function make11958(env) {
    return H.capture(function nativeUpload(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_nativeUploadFromTransport = value4.nativeUploadFromTransport;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_API_BASE = value6.API_BASE;
      const value7 = H.thisArg(this);
      return get_nativeUploadFromTransport(value7, arg1, arg2, get_API_BASE);
    }, env);
  }

  // F11959 · MobileApi
  function make11959(env) {
    return H.capture(function MobileApi() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  return make1740(void 0);
};
