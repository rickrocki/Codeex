// Metro 1091 · ota
module.exports = function(H) {
  // F1092
  function make1092(env) {
    return H.capture(function module1091(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make8097(scope);
      const fn_requestWithTimeout = make8098(scope);
      scope[10] = fn_requestWithTimeout;
      const fn_getUpdateServer = make8099(scope);
      scope[11] = fn_getUpdateServer;
      scope[12] = make8100(scope);
      scope[13] = make8102(scope);
      scope[14] = make8103(scope);
      scope[15] = make8104(scope);
      scope[16] = make8105(scope);
      scope[17] = make8106(scope);
      scope[18] = make8107(scope);
      scope[19] = make8108(scope);
      scope[20] = make8109(scope);
      scope[21] = make8110(void 0);
      scope[22] = make8111(scope);
      scope[23] = make8112(scope);
      scope[24] = make8113(scope);
      scope[25] = make8114(void 0);
      scope[26] = make8115(scope);
      scope[27] = make8116(scope);
      scope[28] = make8118(scope);
      scope[29] = make8119(scope);
      scope[30] = make8120(scope);
      scope[31] = make8121(scope);
      scope[32] = make8122(scope);
      scope[33] = make8123(void 0);
      scope[34] = make8124(void 0);
      scope[35] = make8125(scope);
      scope[36] = make8126(scope);
      scope[37] = make8127(scope);
      scope[38] = make8128(scope);
      scope[39] = make8129(scope);
      scope[40] = make8130(scope);
      scope[41] = make8131(scope);
      scope[42] = make8132(scope);
      scope[43] = make8133(scope);
      scope[44] = make8134(scope);
      scope[45] = make8135(scope);
      const fn_readCurrentMarker = make8136(scope);
      scope[46] = fn_readCurrentMarker;
      scope[47] = make8137(scope);
      scope[48] = make8138(scope);
      scope[49] = make8139(scope);
      scope[50] = make8140(scope);
      scope[51] = make8141(scope);
      scope[52] = make8142(scope);
      scope[53] = make8144(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OTA_ROOT = void 0;
      exports.checkForUpdates = make8117(scope);
      exports.getCurrentOtaAssetUri = make8096(scope);
      exports.getUpdateServer = fn_getUpdateServer;
      exports.readCurrentMarker = fn_readCurrentMarker;
      exports.reportOtaEvent = make8143(scope);
      exports.requestWithTimeout = fn_requestWithTimeout;
      exports.setUpdateServer = make8101(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      scope[6] = "dsh.mobile.updateServer.v1";
      const get_default4 = value11.default;
      const get_fs = get_default4.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value12 = Reflect.apply(get_concat, "", [get_DocumentDir, "/mobile-ota"]);
      exports.OTA_ROOT = value12;
      scope[7] = value12;
      scope[9] = 30000;
      return void 0;
    }, env);
  }

  // F8096 · getCurrentOtaAssetUri
  function make8096(env) {
    return H.capture(function getCurrentOtaAssetUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F8097 · _getCurrentOtaAssetUri
  function make8097(env) {
    return H.capture(function _getCurrentOtaAssetUri() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21222(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F8098 · requestWithTimeout
  function make8098(env) {
    return H.capture(function requestWithTimeout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = {};
      }
      r5 = env;
      r3 = arg1;
      r6 = r5[0];
      r2 = r5[1];
      r2 = r2[5];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.requestWithTimeout;
      r1 = r5[9];
      r2 = Reflect.apply(r2, r0, [r3, r4, r1]);
      return r2;
    }, env);
  }

  // F8099 · getUpdateServer
  function make8099(env) {
    return H.capture(function getUpdateServer() {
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

  // F8100 · _getUpdateServer
  function make8100(env) {
    return H.capture(function _getUpdateServer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21223(r4);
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

  // F8101 · setUpdateServer
  function make8101(env) {
    return H.capture(function setUpdateServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F8102 · _setUpdateServer
  function make8102(env) {
    return H.capture(function _setUpdateServer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21224(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F8103 · getPlatform
  function make8103(env) {
    return H.capture(function getPlatform() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_runtimePlatform = value4.runtimePlatform;
      return get_runtimePlatform("android");
    }, env);
  }

  // F8104 · readNativeBuildMetadata
  function make8104(env) {
    return H.capture(function readNativeBuildMetadata() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r0 = void 0;
              r1 = void 0;
              handler = 112;
              r3 = env;
              r3 = r3[3];
              r3 = r3.NativeModules;
              r3 = r3.DSHAppMeta;
              r2 = r3;
              if (!r3) { block = 66; continue; }
              r3 = r2;
              r3 = r3.getBuildMetadata;
              if (!(typeof r3 === "function")) { block = 66; continue; }
              r3 = r2;
              r2 = r3.getBuildMetadata;
              r2 = Reflect.apply(r2, r3, []);
              r0 = r2;
              if (r2) { block = 68; continue; }
            case 66:
              handler = 112;
              block = 114; continue;
            case 68:
              handler = 112;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r0]);
              r1 = r2;
              r0 = null;
              if (!r2) { block = 110; continue; }
              r2 = r1;
              r0 = null;
              if (!(typeof r2 === "object")) { block = 110; continue; }
              r0 = r1;
            case 110:
              handler = -1;
              return r0;
            case 112:
              handler = -1;
              r0 = caught;
            case 114:
              handler = -1;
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

  // F8105 · effectivePackageId
  function make8105(env) {
    return H.capture(function effectivePackageId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[10];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.buildPackageName;
      r2 = Reflect.apply(r2, r0, []);
      r1 = null;
      if (!(!(r2 == r1))) {
        r3 = r3[8];
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r3.PACKAGE_ID;
      }
      return r2;
    }, env);
  }

  // F8106 · embeddedOtaId
  function make8106(env) {
    return H.capture(function embeddedOtaId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r4 = r4[15];
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, []);
      r1 = null;
      r3 = r4 == r1;
      r5 = void 0;
      if (!(r3)) {
        r5 = r4.embeddedOtaId;
      }
      r4 = null;
      if (!(!(typeof r5 === "number"))) {
        r6 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isSafeInteger;
        r6 = Reflect.apply(r6, r7, [r5]);
        r4 = null;
        if (r6) {
          r0 = 0;
          r3 = r5 > r0;
          r4 = null;
          if (r3) {
            r4 = r5;
          }
        }
      }
      return r4;
    }, env);
  }

  // F8107 · nativeVersionCodeOrNull
  function make8107(env) {
    return H.capture(function nativeVersionCodeOrNull() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r3 = r3[15];
      r2 = void 0;
      r4 = Reflect.apply(r3, r2, []);
      r3 = null;
      if (r4) {
        r5 = r4.versionCode;
        r3 = null;
        if (!(!(typeof r5 === "number"))) {
          r5 = r4.versionCode;
          r0 = 0;
          r2 = r5 > r0;
          r3 = null;
          if (r2) {
            r3 = r4.versionCode;
          }
        }
      }
      return r3;
    }, env);
  }

  // F8108 · nativeBuildNumber
  function make8108(env) {
    return H.capture(function nativeBuildNumber() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = r4[15];
      r2 = void 0;
      r5 = Reflect.apply(r5, r2, []);
      r1 = null;
      r6 = null;
      if (r5) {
        r7 = r5.versionCode;
        r6 = null;
        if (!(!(typeof r7 === "number"))) {
          r7 = r5.versionCode;
          r0 = 0;
          r3 = r7 > r0;
          r6 = null;
          if (r3) {
            r6 = r5.versionCode;
          }
        }
      }
      if (!(!(r6 === r1))) {
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[8];
        r4 = Reflect.apply(r5, r2, [r4]);
        r4 = r4.APP_BUILD_NUMBER;
      } else {
        r5 = globalThis;
        r5 = H.globalValue("String");
        r4 = Reflect.apply(r5, r2, [r6]);
      }
      return r4;
    }, env);
  }

  // F8109 · isDirectChannel
  function make8109(env) {
    return H.capture(function isDirectChannel() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_buildChannel = value4.buildChannel;
      const value5 = get_buildChannel();
      return value5 !== "appstore";
    }, env);
  }

  // F8110 · settle
  function make8110(env) {
    return H.capture(function settle(arg1) {
      const get_then = arg1.then;
      const value = make21226(void 0);
      const value2 = make21225(void 0);
      return Reflect.apply(get_then, arg1, [value2, value]);
    }, env);
  }

  // F8111 · checkPlatform
  function make8111(env) {
    return H.capture(function checkPlatform(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F8112 · _checkPlatform
  function make8112(env) {
    return H.capture(function _checkPlatform() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21227(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F8113 · pickChannelValue
  function make8113(env) {
    return H.capture(function pickChannelValue(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make21228(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make21229(scope);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[14];
      const value8 = value5(value7);
      const get_pickPreferredChannelInfo = value8.pickPreferredChannelInfo;
      return get_pickPreferredChannelInfo(value4);
    }, env);
  }

  // F8114 · firstPlatformError
  function make8114(env) {
    return H.capture(function firstPlatformError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.find;
      r0 = void 0;
      r1 = make21230(r0);
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r5 = "no platform outcome";
        r6 = r3;
        r1 = Reflect.construct(r4, [r5]);
        r1 = H.isObject(r1) ? r1 : r3;
      } else {
        r1 = r2.error;
      }
      return r1;
    }, env);
  }

  // F8115 · channelsForThisClient
  function make8115(env) {
    return H.capture(function channelsForThisClient() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_requestedReleaseChannels = value4.requestedReleaseChannels;
      const value5 = value2[15];
      const value6 = value(value5);
      const get_getBetaUpdatesEnabled = value6.getBetaUpdatesEnabled;
      const value7 = get_getBetaUpdatesEnabled();
      return get_requestedReleaseChannels(value7);
    }, env);
  }

  // F8116 · runPlatformChecks
  function make8116(env) {
    return H.capture(function runPlatformChecks(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_requestedReleaseChannels = value4.requestedReleaseChannels;
      const value5 = value2[15];
      const value6 = value(value5);
      const get_getBetaUpdatesEnabled = value6.getBetaUpdatesEnabled;
      const value7 = get_getBetaUpdatesEnabled();
      const value8 = get_requestedReleaseChannels(value7);
      const get_map = value8.map;
      const value9 = make21231(scope);
      const value10 = Reflect.apply(get_map, value8, [value9]);
      return Reflect.apply(get_all, global_Promise, [value10]);
    }, env);
  }

  // F8117 · checkForUpdates
  function make8117(env) {
    return H.capture(function checkForUpdates(arg1) {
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

  // F8118 · _checkForUpdates
  function make8118(env) {
    return H.capture(function _checkForUpdates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21232(r4);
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

  // F8119 · checkDirect
  function make8119(env) {
    return H.capture(function checkDirect(arg1) {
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

  // F8120 · _checkDirect
  function make8120(env) {
    return H.capture(function _checkDirect() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21233(r4);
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

  // F8121 · newerOf
  function make8121(env) {
    return H.capture(function newerOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = arg2;
      if (!(r3)) {
        return r4;
      }
      if (!(r4)) {
        return r3;
      }
      r5 = env;
      r7 = r5[0];
      r5 = r5[1];
      r6 = r5[12];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r8 = r6.parseBuildNumber;
      r6 = r4.buildNumber;
      r6 = Reflect.apply(r8, r1, [r6]);
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = 0;
      }
      r5 = r5[12];
      r5 = Reflect.apply(r7, r1, [r5]);
      r7 = r5.parseBuildNumber;
      r5 = r3.buildNumber;
      r5 = Reflect.apply(r7, r1, [r5]);
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      if (!(!(r6 > r5))) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F8122 · newerOta
  function make8122(env) {
    return H.capture(function newerOta(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = arg2;
      if (!(r4)) {
        return r3;
      }
      if (!(r3)) {
        return r4;
      }
      r5 = env;
      r7 = r5[0];
      r5 = r5[1];
      r6 = r5[12];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r8 = r6.parseBuildNumber;
      r6 = r4.buildNumber;
      r6 = Reflect.apply(r8, r1, [r6]);
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = 0;
      }
      r5 = r5[12];
      r5 = Reflect.apply(r7, r1, [r5]);
      r7 = r5.parseBuildNumber;
      r5 = r3.buildNumber;
      r5 = Reflect.apply(r7, r1, [r5]);
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      if (!(!(r6 > r5))) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F8123 · githubRouteOf
  function make8123(env) {
    return H.capture(function githubRouteOf(arg1, arg2) {
      const value = {origin: "github", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
      const global_String = H.globalValue("String");
      const get_buildNumber = arg1.buildNumber;
      const value2 = global_String(get_buildNumber);
      value.buildNumber = value2;
      value.downloadUrl = arg2;
      const get_apkSize = arg1.apkSize;
      value.fileSize = get_apkSize;
      const get_apkSha256 = arg1.apkSha256;
      const get_toLowerCase = get_apkSha256.toLowerCase;
      const value3 = Reflect.apply(get_toLowerCase, get_apkSha256, []);
      value.checksumSha256 = value3;
      return value;
    }, env);
  }

  // F8124 · platformRouteOf
  function make8124(env) {
    return H.capture(function platformRouteOf(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.downloadUrl;
      if (!(r1)) {
        r0 = null;
        return r0;
      }
      r1 = {origin: "platform", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
      r3 = r2.buildNumber;
      r1.buildNumber = r3;
      r3 = r2.downloadUrl;
      r1.downloadUrl = r3;
      r3 = r2.fileSize;
      r1.fileSize = r3;
      r3 = r2.checksumSha256;
      r1.checksumSha256 = r3;
      r2 = r2.chunkManifestUrl;
      r1.chunkManifestUrl = r2;
      return r1;
    }, env);
  }

  // F8125 · assembleOtaRoutes
  function make8125(env) {
    return H.capture(function assembleOtaRoutes(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F8126 · _assembleOtaRoutes
  function make8126(env) {
    return H.capture(function _assembleOtaRoutes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21234(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F8127 · assembleFullRoutes
  function make8127(env) {
    return H.capture(function assembleFullRoutes(arg1, arg2) {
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

  // F8128 · _assembleFullRoutes
  function make8128(env) {
    return H.capture(function _assembleFullRoutes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21235(r4);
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

  // F8129 · checkPaid
  function make8129(env) {
    return H.capture(function checkPaid(arg1, arg2) {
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

  // F8130 · _checkPaid
  function make8130(env) {
    return H.capture(function _checkPaid() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21236(r4);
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

  // F8131 · buildInfoFromManifest
  function make8131(env) {
    return H.capture(function buildInfoFromManifest(arg1) {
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

  // F8132 · _buildInfoFromManifest
  function make8132(env) {
    return H.capture(function _buildInfoFromManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21237(r4);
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

  // F8133 · buildInfoFromOtaManifest
  function make8133(env) {
    return H.capture(function buildInfoFromOtaManifest(arg1, arg2) {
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

  // F8134 · _buildInfoFromOtaManifest
  function make8134(env) {
    return H.capture(function _buildInfoFromOtaManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21238(r4);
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

  // F8135 · buildFullUpdateInfo
  function make8135(env) {
    return H.capture(function buildFullUpdateInfo(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r4 = r8.version;
            if (!r4) { block = 24; continue; }
            r4 = r8.version;
            if (typeof r4 === "object") { block = 28; continue; }
          case 24:
            r15 = {};
            block = 33; continue;
          case 28:
            r15 = r8.version;
          case 33:
            r4 = r15.version_name;
            r7 = null;
            r13 = null;
            if (!(typeof r4 === "string")) { block = 57; continue; }
            r13 = r15.version_name;
          case 57:
            r4 = env;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[12];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r9 = r6.parseBuildNumber;
            r6 = r15.build_number;
            r16 = Reflect.apply(r9, r1, [r6]);
            r9 = r15.channel;
            r6 = "beta";
            if (r9 === r6) { block = 129; continue; }
            r9 = arg3;
            r10 = r15.channel;
            r6 = "stable";
            if (!(r10 === r6)) { block = 134; continue; }
          case 129:
            r9 = r15.channel;
          case 134:
            r17 = arg2;
            r6 = r8.download_url;
            r11 = null;
            if (!(typeof r6 === "string")) { block = 195; continue; }
            r6 = r4[6];
            r6 = Reflect.apply(r5, r1, [r6]);
            r12 = r6.validateUpdateUrl;
            r10 = r8.download_url;
            r6 = r4[7];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.t;
            r11 = Reflect.apply(r12, r1, [r10, r17, r6]);
          case 195:
            r6 = r8.chunk_manifest_url;
            r10 = null;
            if (!(typeof r6 === "string")) { block = 253; continue; }
            r6 = r4[6];
            r6 = Reflect.apply(r5, r1, [r6]);
            r14 = r6.validateUpdateUrl;
            r12 = r8.chunk_manifest_url;
            r6 = r4[7];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.t;
            r10 = Reflect.apply(r14, r1, [r12, r17, r6]);
          case 253:
            r6 = r8.checksum_sha256;
            r12 = "";
            if (!(typeof r6 === "string")) { block = 286; continue; }
            r14 = r8.checksum_sha256;
            r6 = r14.toLowerCase;
            r12 = Reflect.apply(r6, r14, []);
          case 286:
            if (!r13) { block = 616; continue; }
            r6 = r4[12];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.parseVersion;
            r6 = Reflect.apply(r6, r1, [r13]);
            if (!r6) { block = 616; continue; }
            if (r16 === r7) { block = 616; continue; }
            if (!r11) { block = 355; continue; }
            r14 = new RegExp("^[a-f0-9]{64}$", "");
            r6 = r14.test;
            r6 = Reflect.apply(r6, r14, [r12]);
            if (r6) { block = 403; continue; }
          case 355:
            r6 = globalThis;
            r17 = H.globalValue("Error");
            r6 = r4[7];
            r6 = Reflect.apply(r5, r1, [r6]);
            r14 = r6.t;
            r6 = "svc.update.fullNoTrust";
            r20 = Reflect.apply(r14, r1, [r6]);
            r14 = void 0;
            r21 = r14;
            r6 = Reflect.construct(r17, [r20]);
            r6 = H.isObject(r6) ? r6 : r14;
            throw r6;
          case 403:
            r6 = {kind: "full", versionName: null, buildNumber: null, fileSize: null, releaseNotes: null, checksumSha256: null, downloadUrl: null, chunkManifestUrl: null, forceUpdate: null, updatePolicy: null, otaId: null, releaseChannel: null, minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: ""};
            r6.versionName = r13;
            r13 = globalThis;
            r14 = H.globalValue("String");
            r14 = Reflect.apply(r14, r1, [r16]);
            r6.buildNumber = r14;
            r14 = H.globalValue("Number");
            r13 = r8.file_size;
            if (!(r13 == r7)) { block = 456; continue; }
            r13 = r15.file_size;
          case 456:
            r13 = Reflect.apply(r14, r1, [r13]);
            if (r13) { block = 466; continue; }
            r13 = 0;
          case 466:
            r6.fileSize = r13;
            r13 = r4[23];
            r13 = Reflect.apply(r5, r1, [r13]);
            r14 = r13.toReleaseNotes;
            r13 = r8.release_notes_i18n;
            r13 = Reflect.apply(r14, r1, [r13]);
            if (!(r13 == r7)) { block = 526; continue; }
            r14 = r4[23];
            r14 = Reflect.apply(r5, r1, [r14]);
            r15 = r14.toReleaseNotes;
            r14 = r8.release_notes;
            r13 = Reflect.apply(r15, r1, [r14]);
          case 526:
            r6.releaseNotes = r13;
            r6.checksumSha256 = r12;
            r6.downloadUrl = r11;
            r6.chunkManifestUrl = r10;
            r10 = r8.force_update;
            r2 = true;
            r3 = r10 === r2;
            r6.forceUpdate = r3;
            r11 = r8.force_update;
            r10 = "suggested";
            if (!(r11 === r2)) { block = 580; continue; }
            r10 = "mandatory";
          case 580:
            r6.updatePolicy = r10;
            r6.releaseChannel = r9;
            r9 = r8.min_supported_build_number;
            r7 = null;
            if (!(typeof r9 === "string")) { block = 610; continue; }
            r7 = r8.min_supported_build_number;
          case 610:
            r6.minNativeBuildNumber = r7;
            return r6;
          case 616:
            r6 = globalThis;
            r6 = H.globalValue("Error");
            r4 = r4[7];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.t;
            r4 = "svc.update.fullMetaBad";
            r20 = Reflect.apply(r5, r1, [r4]);
            r5 = void 0;
            r21 = r5;
            r4 = Reflect.construct(r6, [r20]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F8136 · readCurrentMarker
  function make8136(env) {
    return H.capture(function readCurrentMarker() {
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

  // F8137 · _readCurrentMarker
  function make8137(env) {
    return H.capture(function _readCurrentMarker() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21239(r4);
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

  // F8138 · appliedOtaIdRef
  function make8138(env) {
    return H.capture(function appliedOtaIdRef() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[49];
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

  // F8139 · _appliedOtaIdRef
  function make8139(env) {
    return H.capture(function _appliedOtaIdRef() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21240(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[49] = r2;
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

  // F8140 · appliedOtaBuildNumber
  function make8140(env) {
    return H.capture(function appliedOtaBuildNumber() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[51];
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

  // F8141 · _appliedOtaBuildNumber
  function make8141(env) {
    return H.capture(function _appliedOtaBuildNumber() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21241(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[51] = r2;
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

  // F8142 · buildUpdateInfo
  function make8142(env) {
    return H.capture(function buildUpdateInfo(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r7 = arg1;
      r3 = r7.version_name;
      r6 = null;
      r15 = null;
      if (!(!(typeof r3 === "string"))) {
        r15 = r7.version_name;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[12];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r8 = r5.parseBuildNumber;
      r5 = r7.build_number;
      r18 = Reflect.apply(r8, r1, [r5]);
      if (r15) {
        r5 = r3[12];
        r5 = Reflect.apply(r4, r1, [r5]);
        r5 = r5.parseVersion;
        r5 = Reflect.apply(r5, r1, [r15]);
        if (r5) {
          if (!(r18 === r6)) {
            r19 = arg2;
            r5 = r7.bundle_url;
            r13 = null;
            if (!(!(typeof r5 === "string"))) {
              r5 = r3[6];
              r5 = Reflect.apply(r4, r1, [r5]);
              r9 = r5.validateUpdateUrl;
              r8 = r7.bundle_url;
              r5 = r3[7];
              r5 = Reflect.apply(r4, r1, [r5]);
              r5 = r5.t;
              r13 = Reflect.apply(r9, r1, [r8, r19, r5]);
            }
            if (!(r13)) {
              r5 = globalThis;
              r9 = H.globalValue("Error");
              r5 = r3[7];
              r5 = Reflect.apply(r4, r1, [r5]);
              r8 = r5.t;
              r5 = "svc.update.otaNoUrl";
              r22 = Reflect.apply(r8, r1, [r5]);
              r8 = void 0;
              r23 = r8;
              r5 = Reflect.construct(r9, [r22]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            }
            r5 = r7.bundle_sha256;
            r8 = "";
            r9 = r8;
            if (!(!(typeof r5 === "string"))) {
              r10 = r7.bundle_sha256;
              r5 = r10.toLowerCase;
              r9 = Reflect.apply(r5, r10, []);
            }
            r10 = new RegExp("^[a-f0-9]{64}$", "");
            r5 = r10.test;
            r5 = Reflect.apply(r5, r10, [r9]);
            r14 = r9;
            if (!(r5)) {
              r5 = globalThis;
              r10 = H.globalValue("Error");
              r5 = r3[7];
              r5 = Reflect.apply(r4, r1, [r5]);
              r9 = r5.t;
              r5 = "svc.update.otaBadSha";
              r22 = Reflect.apply(r9, r1, [r5]);
              r9 = void 0;
              r23 = r9;
              r5 = Reflect.construct(r10, [r22]);
              r5 = H.isObject(r5) ? r5 : r9;
              throw r5;
            }
            r5 = r7.chunk_manifest_url;
            r12 = null;
            if (!(!(typeof r5 === "string"))) {
              r5 = r7.chunk_manifest_url;
              r5 = r5.length;
              r0 = 0;
              r2 = r5 > r0;
              r12 = null;
              if (r2) {
                r5 = r3[6];
                r5 = Reflect.apply(r4, r1, [r5]);
                r10 = r5.validateUpdateUrl;
                r9 = r7.chunk_manifest_url;
                r5 = r3[7];
                r5 = Reflect.apply(r4, r1, [r5]);
                r5 = r5.t;
                r12 = Reflect.apply(r10, r1, [r9, r19, r5]);
              }
            }
            r16 = r7.force_reload;
            r5 = r7.assets_manifest_url;
            r11 = null;
            if (!(!(typeof r5 === "string"))) {
              r5 = r3[6];
              r5 = Reflect.apply(r4, r1, [r5]);
              r10 = r5.validateUpdateUrl;
              r9 = r7.assets_manifest_url;
              r5 = r3[7];
              r5 = Reflect.apply(r4, r1, [r5]);
              r5 = r5.t;
              r11 = Reflect.apply(r10, r1, [r9, r19, r5]);
            }
            r5 = r7.asset_base_url;
            r10 = null;
            if (!(!(typeof r5 === "string"))) {
              r5 = r3[6];
              r5 = Reflect.apply(r4, r1, [r5]);
              r17 = r5.validateUpdateUrl;
              r9 = r7.asset_base_url;
              r5 = r3[7];
              r5 = Reflect.apply(r4, r1, [r5]);
              r5 = r5.t;
              r10 = Reflect.apply(r17, r1, [r9, r19, r5]);
            }
            r5 = r7.asset_query_suffix;
            if (!(!(typeof r5 === "string"))) {
              r8 = r7.asset_query_suffix;
            }
            r5 = r7.assets_sha256;
            r9 = null;
            if (!(!(typeof r5 === "string"))) {
              r19 = new RegExp("^[a-f0-9]{64}$", "i");
              r17 = r19.test;
              r5 = r7.assets_sha256;
              r5 = Reflect.apply(r17, r19, [r5]);
              r9 = null;
              if (r5) {
                r17 = r7.assets_sha256;
                r5 = r17.toLowerCase;
                r9 = Reflect.apply(r5, r17, []);
              }
            }
            r5 = {kind: "ota", versionName: null, buildNumber: null, fileSize: null, releaseNotes: null, checksumSha256: null, downloadUrl: null, chunkManifestUrl: null, forceUpdate: null, updatePolicy: null, otaId: null, releaseChannel: null, minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: null, bundleSignature: null, signatureKeyId: null};
            r5.versionName = r15;
            r15 = globalThis;
            r17 = H.globalValue("String");
            r17 = Reflect.apply(r17, r1, [r18]);
            r5.buildNumber = r17;
            r17 = H.globalValue("Number");
            r15 = r7.bundle_size;
            r15 = Reflect.apply(r17, r1, [r15]);
            if (!(r15)) {
              r15 = 0;
            }
            r5.fileSize = r15;
            r15 = r3[23];
            r15 = Reflect.apply(r4, r1, [r15]);
            r17 = r15.toReleaseNotes;
            r15 = r7.release_notes_i18n;
            r15 = Reflect.apply(r17, r1, [r15]);
            if (!(!(r15 == r6))) {
              r17 = r3[23];
              r17 = Reflect.apply(r4, r1, [r17]);
              r18 = r17.toReleaseNotes;
              r17 = r7.release_notes;
              r15 = Reflect.apply(r18, r1, [r17]);
            }
            r2 = true;
            r2 = r16 === r2;
            r5.releaseNotes = r15;
            r5.checksumSha256 = r14;
            r5.downloadUrl = r13;
            r5.chunkManifestUrl = r12;
            r5.forceUpdate = r2;
            r12 = "suggested";
            if (r2) {
              r12 = "mandatory";
            }
            r5.updatePolicy = r12;
            r12 = r7.id;
            r13 = null;
            if (!(!(typeof r12 === "number"))) {
              r13 = r7.id;
            }
            r12 = arg3;
            r5.otaId = r13;
            r5.releaseChannel = r12;
            r13 = r7.min_native_build_number;
            r12 = null;
            if (!(!(typeof r13 === "string"))) {
              r13 = r7.min_native_build_number;
              r13 = r13.length;
              r0 = 0;
              r2 = r13 > r0;
              r12 = null;
              if (r2) {
                r12 = r7.min_native_build_number;
              }
            }
            r5.minNativeBuildNumber = r12;
            r5.assetsManifestUrl = r11;
            r5.assetBaseUrl = r10;
            r5.assetsSha256 = r9;
            r5.assetQuerySuffix = r8;
            r9 = r7.bundle_signature;
            r8 = null;
            if (!(!(typeof r9 === "string"))) {
              r10 = r7.bundle_signature;
              r9 = r10.trim;
              r8 = Reflect.apply(r9, r10, []);
            }
            r5.bundleSignature = r8;
            r8 = r7.signature_key_id;
            r6 = null;
            if (!(!(typeof r8 === "string"))) {
              r6 = r7.signature_key_id;
            }
            r5.signatureKeyId = r6;
            return r5;
          }
        }
      }
      r5 = globalThis;
      r5 = H.globalValue("Error");
      r3 = r3[7];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.t;
      r3 = "svc.update.otaMetaBad";
      r22 = Reflect.apply(r4, r1, [r3]);
      r4 = void 0;
      r23 = r4;
      r3 = Reflect.construct(r5, [r22]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8143 · reportOtaEvent
  function make8143(env) {
    return H.capture(function reportOtaEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[53];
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

  // F8144 · _reportOtaEvent
  function make8144(env) {
    return H.capture(function _reportOtaEvent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21242(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[53] = r2;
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

  // F21222
  function make21222(env) {
    return H.capture(function fn21222(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31105(scope));
    }, env);
  }

  // F21223
  function make21223(env) {
    return H.capture(function fn21223() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31106(scope));
    }, env);
  }

  // F21224
  function make21224(env) {
    return H.capture(function fn21224(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31107(scope));
    }, env);
  }

  // F21225
  function make21225(env) {
    return H.capture(function fn21225(arg1) {
      const value = {ok: true, value: null};
      value.value = arg1;
      return value;
    }, env);
  }

  // F21226
  function make21226(env) {
    return H.capture(function fn21226(arg1) {
      const value = {ok: false, error: null};
      value.error = arg1;
      return value;
    }, env);
  }

  // F21227
  function make21227(env) {
    return H.capture(function fn21227(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make31108(scope));
    }, env);
  }

  // F21228
  function make21228(env) {
    return H.capture(function fn21228(arg1) {
      return arg1.ok;
    }, env);
  }

  // F21229
  function make21229(env) {
    return H.capture(function fn21229(arg1) {
      const value = env[0];
      const get_value = arg1.value;
      return value(get_value);
    }, env);
  }

  // F21230
  function make21230(env) {
    return H.capture(function fn21230(arg1) {
      const get_ok = arg1.ok;
      return !get_ok;
    }, env);
  }

  // F21231
  function make21231(env) {
    return H.capture(function fn21231(arg1) {
      const get_p = env.p;
      const value = get_p[22];
      const value2 = env[0];
      const value3 = value(value2, arg1);
      const get_then = value3.then;
      const value4 = make21226(void 0);
      const value5 = make21225(void 0);
      return Reflect.apply(get_then, value3, [value5, value4]);
    }, env);
  }

  // F21232
  function make21232(env) {
    return H.capture(function fn21232(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31109(scope));
    }, env);
  }

  // F21233
  function make21233(env) {
    return H.capture(function fn21233(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make31110(scope));
    }, env);
  }

  // F21234
  function make21234(env) {
    return H.capture(function fn21234(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make31111(scope));
    }, env);
  }

  // F21235
  function make21235(env) {
    return H.capture(function fn21235(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31112(scope));
    }, env);
  }

  // F21236
  function make21236(env) {
    return H.capture(function fn21236(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31113(scope));
    }, env);
  }

  // F21237
  function make21237(env) {
    return H.capture(function fn21237(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31114(scope));
    }, env);
  }

  // F21238
  function make21238(env) {
    return H.capture(function fn21238(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[10] = 0;
      return H.generator(make31115(scope));
    }, env);
  }

  // F21239
  function make21239(env) {
    return H.capture(function fn21239() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31116(scope));
    }, env);
  }

  // F21240
  function make21240(env) {
    return H.capture(function fn21240() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make31117(scope));
    }, env);
  }

  // F21241
  function make21241(env) {
    return H.capture(function fn21241() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31118(scope));
    }, env);
  }

  // F21242
  function make21242(env) {
    return H.capture(function fn21242(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31119(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31105 · ?anon_0_
  function make31105(env) {
    return H.capture(function fn31105(arg1) {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 467; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = globalThis;
              r13 = "/current/assets/";
              r12 = "";
              r11 = "/";
              r10 = void 0;
              r9 = "file://";
              if (r6 === r7) { block = 433; continue; }
            case 71:
              handler = 405;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r16 === r6) { block = 201; continue; }
              if (r5 === r6) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 150; continue; }
              r17 = null;
              if (!r0) { block = 127; continue; }
              r6 = r1[1];
              r18 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r17 = Reflect.apply(r6, r9, [r18]);
            case 127:
              handler = 405;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 150:
              handler = 405;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 173:
              handler = 405;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 182:
              handler = 405;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 201:
              handler = 405;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 377; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r10;
              if (!r19) { block = 362; continue; }
              r17 = r19.startsWith;
              r17 = Reflect.apply(r17, r19, [r11]);
              if (r17) { block = 362; continue; }
              r17 = r19.split;
              r20 = Reflect.apply(r17, r19, [r11]);
              r18 = r20.some;
              r17 = make36218(r10);
              r17 = Reflect.apply(r18, r20, [r17]);
              if (r17) { block = 362; continue; }
              r18 = r15[7];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r12, [r18, r13, r19]);
              r6[0] = r18;
              r1[3] = r5;
              r6 = r15[5];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.exists;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 362:
              handler = 405;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 377:
              handler = 405;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 396:
              handler = 405;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 405:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 424; continue; }
              r1[2] = r5;
              block = 71; continue;
            case 424:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 433:
              handler = -1;
              if (r3 === r5) { block = 465; continue; }
              if (r3 === r4) { block = 453; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 453:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 465:
              handler = -1;
              throw r0;
            case 467:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31106 · ?anon_0_
  function make31106(env) {
    return H.capture(function fn31106() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 407; continue; }
            case 49:
              handler = 379;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 270; continue; }
              if (r5 === r6) { block = 220; continue; }
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 188; continue; }
              r11 = r1[0];
              r11[0] = r0;
              r6 = r11[0];
              if (r6) { block = 106; continue; }
              r1[2] = r10;
              block = 224; continue;
            case 106:
              handler = 379;
              r6 = r1[1];
              r13 = r6[0];
              r12 = r6[1];
              r12 = r12[6];
              r12 = Reflect.apply(r13, r8, [r12]);
              r12 = r12.normalizeServer;
              r11 = r11[0];
              r13 = r6[0];
              r6 = r6[1];
              r6 = r6[7];
              r6 = Reflect.apply(r13, r8, [r6]);
              r6 = r6.t;
              r11 = Reflect.apply(r12, r8, [r11, r6]);
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 188:
              handler = 379;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 211:
              handler = 379;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 220:
              handler = 379;
              r1[2] = r10;
            case 224:
              handler = 379;
              r6 = r1[1];
              r11 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r11, r8, [r6]);
              r11 = r6.DEFAULT_UPDATE_SERVER;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 270:
              handler = 379;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 351; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r6 = r9[4];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[6];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 351:
              handler = 379;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 370:
              handler = 379;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 379:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 398; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 398:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 407:
              handler = -1;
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

  // F31107 · ?anon_0_
  function make31107(env) {
    return H.capture(function fn31107(arg1) {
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
              if (r0 === r4) { block = 308; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 271; continue; }
              handler = 260;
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
              handler = 260;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 260;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 260;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = env.p;
              r13 = r1[0];
              r8 = r7[4];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[6];
              r14 = r7[0];
              r7 = r7[1];
              r11 = r7[6];
              r12 = void 0;
              r11 = Reflect.apply(r14, r12, [r11]);
              r11 = r11.normalizeServer;
              r7 = r7[7];
              r7 = Reflect.apply(r14, r12, [r7]);
              r7 = r7.t;
              r7 = Reflect.apply(r11, r12, [r13, r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 260;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 260;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 260:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 271:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 294; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 294:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 306:
              handler = -1;
              throw r0;
            case 308:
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

  // F31108 · ?anon_0_
  function make31108(env) {
    return H.capture(function fn31108(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1013; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 976; continue; }
              handler = 965;
              r2 = r4;
              r1[9] = r4;
              r8 = r1[8];
              r5 = 0;
              if (r5 === r8) { block = 484; continue; }
              r7 = 1;
              if (r7 === r8) { block = 442; continue; }
              if (r3 === r7) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r1[3] = r0;
              r8 = r0;
              r10 = H.begin(r8);
              r1[3] = r8;
              r14 = void 0;
              r1[4] = r14;
              r9 = r10;
              step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
              r12 = r9;
              r9 = r12 === r14;
              if (r9) { block = 124; continue; }
              r1[4] = r8;
            case 124:
              handler = 965;
              r10 = r1[6];
              r8 = r1[4];
              r10[7] = r8;
              r1[4] = r14;
              r8 = r12;
              if (r9) { block = 180; continue; }
              r11 = r1[3];
              r10 = r12;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10 === r14;
              r9 = r11;
              r8 = r10;
              if (r11) { block = 180; continue; }
              r1[4] = r12;
              r9 = r11;
              r8 = r10;
            case 180:
              handler = 965;
              r11 = r1[6];
              r10 = r1[4];
              r11[8] = r10;
              if (r9) { block = 198; continue; }
              H.close(r8, false);
            case 198:
              handler = 965;
              r8 = r1[6];
              r8 = r8[7];
              r8 = r8.ok;
              if (r8) { block = 245; continue; }
              r8 = r1[6];
              r8 = r8[8];
              r8 = r8.ok;
              if (r8) { block = 245; continue; }
              r8 = r1[6];
              r8 = r8[7];
              r8 = r8.error;
              throw r8;
            case 245:
              handler = 965;
              r8 = r1[6];
              r8 = r8[7];
              r8 = r8.ok;
              r10 = null;
              if (!r8) { block = 276; continue; }
              r8 = r1[6];
              r8 = r8[7];
              r10 = r8.value;
            case 276:
              handler = 965;
              r8 = r1[6];
              r8[9] = r10;
              r8 = r8[8];
              r8 = r8.ok;
              r9 = null;
              if (!r8) { block = 311; continue; }
              r8 = r1[6];
              r8 = r8[8];
              r9 = r8.value;
            case 311:
              handler = 965;
              r8 = r1[6];
              r10 = r1[7];
              r8[10] = r9;
              r9 = {info: null, full: null, ota: null};
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[13];
              r10 = Reflect.apply(r11, r14, [r10]);
              r13 = r10.pickPlatformUpdate;
              r12 = r8[9];
              r11 = r8[10];
              r10 = r8[3];
              r10 = Reflect.apply(r13, r14, [r12, r11, r10]);
              r9.info = r10;
              r10 = r8[9];
              r9.full = r10;
              r8 = r8[10];
              r9.ota = r8;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 414:
              handler = 965;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 433:
              handler = 965;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 442:
              handler = 965;
              if (r3 === r7) { block = 475; continue; }
              r12 = r0;
              if (!(r3 === r4)) { block = 638; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 475:
              handler = 965;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 484:
              handler = 965;
              r7 = 1;
              if (r3 === r7) { block = 956; continue; }
              if (r3 === r4) { block = 937; continue; }
              r8 = env.p;
              r1[7] = r8;
              r11 = H.scope(r8);
              r1[6] = r11;
              r12 = r1[0];
              r9 = r1[1];
              r11[0] = r9;
              r9 = void 0;
              r11[1] = r9;
              r11[2] = r9;
              r11[3] = r9;
              r11[4] = r9;
              r11[5] = r9;
              r11[6] = r9;
              r11[7] = r9;
              r11[8] = r9;
              r11[9] = r9;
              r11[10] = r9;
              r13 = r8[0];
              r11 = r8[1];
              r11 = r11[6];
              r11 = Reflect.apply(r13, r9, [r11]);
              r11 = r11.normalizeServer;
              r1[5] = r11;
              if (r12) { block = 638; continue; }
              r8 = r8[11];
              r8 = Reflect.apply(r8, r9, []);
              r1[8] = r7;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 638:
              handler = 965;
              r10 = r1[5];
              r7 = r1[6];
              r8 = r1[7];
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[7];
              r11 = void 0;
              r9 = Reflect.apply(r13, r11, [r9]);
              r9 = r9.t;
              r9 = Reflect.apply(r10, r11, [r12, r9]);
              r7[1] = r9;
              r9 = r8[19];
              r9 = Reflect.apply(r9, r11, []);
              r7[2] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r9, r11, [r8]);
              r8 = r8.parseBuildNumber;
              r7 = r7[2];
              r8 = Reflect.apply(r8, r11, [r7]);
              r1[2] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 742; continue; }
              r1[2] = r5;
            case 742:
              handler = 965;
              r9 = r1[6];
              r5 = r1[7];
              r7 = r1[2];
              r9[3] = r7;
              r7 = {package_id: null, platform: null, channel: null};
              r8 = r5[16];
              r8 = Reflect.apply(r8, r11, []);
              r7.package_id = r8;
              r8 = r5[14];
              r8 = Reflect.apply(r8, r11, []);
              r7.platform = r8;
              r8 = r9[0];
              r7.channel = r8;
              r9[4] = r7;
              r7 = r5[2];
              r10 = r7.default;
              r8 = make36219(r9);
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = Reflect.apply(r8, r11, []);
              r9[5] = r8;
              r8 = r7.default;
              r7 = make36220(r9);
              r7 = Reflect.apply(r8, r11, [r7]);
              r7 = Reflect.apply(r7, r11, []);
              r9[6] = r7;
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = r8.all;
              r10 = r5[21];
              r5 = r9[5];
              r12 = Reflect.apply(r10, r11, [r5]);
              r5 = [];
              r5[0] = r12;
              r9 = r9[6];
              r9 = Reflect.apply(r10, r11, [r9]);
              r5[1] = r9;
              r7 = Reflect.apply(r7, r8, [r5]);
              r1[8] = r4;
              r5 = 1;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 937:
              handler = 965;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 956:
              handler = 965;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 965:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 976:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1011; continue; }
              if (r3 === r4) { block = 999; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 999:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1011:
              handler = -1;
              throw r0;
            case 1013:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31109 · ?anon_0_
  function make31109(env) {
    return H.capture(function fn31109(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 1912; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1875; continue; }
              handler = 1864;
              r2 = r4;
              r1[7] = r4;
              r9 = r1[6];
              r5 = 0;
              if (r5 === r9) { block = 1601; continue; }
              r8 = 1;
              if (r8 === r9) { block = 1339; continue; }
              if (r4 === r9) { block = 1193; continue; }
              if (r6 === r9) { block = 900; continue; }
              r7 = 4;
              if (r7 === r9) { block = 181; continue; }
              r7 = 5;
              if (r7 === r9) { block = 139; continue; }
              if (r3 === r8) { block = 130; continue; }
              r7 = r0;
              if (!(r3 === r4)) { block = 704; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r0;
              return r9;
            case 130:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 139:
              handler = 1864;
              if (r3 === r8) { block = 172; continue; }
              r12 = r0;
              if (!(r3 === r4)) { block = 389; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r0;
              return r9;
            case 172:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 181:
              handler = 1864;
              if (r3 === r8) { block = 891; continue; }
              if (r3 === r4) { block = 872; continue; }
              r1[1] = r0;
              r9 = r0;
              r13 = H.begin(r9);
              r1[1] = r9;
              r10 = void 0;
              r1[2] = r10;
              r11 = r13;
              step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
              r15 = r11;
              r11 = r15 === r10;
              if (r11) { block = 236; continue; }
              r1[2] = r9;
            case 236:
              handler = 1864;
              r13 = r1[4];
              r9 = r1[2];
              r13[5] = r9;
              r1[2] = r10;
              r9 = r15;
              if (r11) { block = 292; continue; }
              r14 = r1[1];
              r13 = r15;
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r14 = r13 === r10;
              r11 = r14;
              r9 = r13;
              if (r14) { block = 292; continue; }
              r1[2] = r15;
              r11 = r14;
              r9 = r13;
            case 292:
              handler = 1864;
              r14 = r1[4];
              r13 = r1[2];
              r14[6] = r13;
              if (r11) { block = 310; continue; }
              H.close(r9, false);
            case 310:
              handler = 1864;
              r9 = r1[4];
              r11 = r1[5];
              r15 = r11[24];
              r14 = r9[5];
              r13 = make36223(r10);
              r13 = Reflect.apply(r15, r10, [r14, r13]);
              r9[7] = r13;
              r13 = r11[0];
              r11 = r11[1];
              r11 = r11[21];
              r11 = Reflect.apply(r13, r10, [r11]);
              r13 = r11.pickNewestManifest;
              r11 = r9[6];
              r11 = Reflect.apply(r13, r10, [r11]);
              r9[8] = r11;
              r9 = r9[8];
              r12 = null;
              if (r9) { block = 816; continue; }
            case 389:
              handler = 1864;
              r9 = r1[4];
              r11 = r1[5];
              r9[9] = r12;
              r17 = r11[32];
              r16 = r9[9];
              r13 = r9[7];
              r12 = null;
              r14 = r13 == r12;
              r11 = void 0;
              r9 = void 0;
              if (r14) { block = 431; continue; }
              r9 = r13.kind;
            case 431:
              handler = 1864;
              r13 = "ota";
              r15 = null;
              if (!(r9 === r13)) { block = 449; continue; }
              r9 = r1[4];
              r15 = r9[7];
            case 449:
              handler = 1864;
              r9 = r1[4];
              r14 = r1[5];
              r15 = Reflect.apply(r17, r11, [r16, r15]);
              r9[10] = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[13];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.pickPlatformUpdate;
              r9 = r9[7];
              r15 = r9 == r12;
              r14 = void 0;
              if (r15) { block = 508; continue; }
              r14 = r9.kind;
            case 508:
              handler = 1864;
              r9 = "full";
              r15 = null;
              if (!(r14 === r9)) { block = 526; continue; }
              r9 = r1[4];
              r15 = r9[7];
            case 526:
              handler = 1864;
              r14 = r1[4];
              r9 = r1[5];
              r14 = r14[10];
              r18 = r9[0];
              r17 = r9[1];
              r17 = r17[12];
              r17 = Reflect.apply(r18, r11, [r17]);
              r17 = r17.parseBuildNumber;
              r9 = r9[19];
              r9 = Reflect.apply(r9, r11, []);
              r9 = Reflect.apply(r17, r11, [r9]);
              r1[3] = r9;
              if (!(r9 == r12)) { block = 586; continue; }
              r1[3] = r5;
            case 586:
              handler = 1864;
              r5 = r1[4];
              r9 = r1[3];
              r9 = Reflect.apply(r16, r11, [r15, r14, r9]);
              r5[11] = r9;
              r9 = r5[11];
              r5 = r1[4];
              if (r9) { block = 683; continue; }
              r15 = r5[5];
              r14 = r15.some;
              r9 = make36224(r11);
              r9 = Reflect.apply(r14, r15, [r9]);
              if (r9) { block = 668; continue; }
              r9 = r1[4];
              r14 = r9[8];
              if (r14) { block = 668; continue; }
              r14 = r1[5];
              r14 = r14[25];
              r9 = r9[5];
              r9 = Reflect.apply(r14, r11, [r9]);
              throw r9;
            case 668:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              return r9;
            case 683:
              handler = 1864;
              r5 = r5[11];
              r5 = r5.kind;
              if (r5 === r13) { block = 723; continue; }
              r5 = r1[4];
              r7 = r5[11];
            case 704:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 723:
              handler = 1864;
              r5 = r1[4];
              r7 = r1[5];
              r9 = r7[35];
              r7 = r5[11];
              r14 = r5[7];
              r15 = r14 == r12;
              r5 = void 0;
              if (r15) { block = 757; continue; }
              r5 = r14.kind;
            case 757:
              handler = 1864;
              r12 = null;
              if (!(r5 === r13)) { block = 771; continue; }
              r5 = r1[4];
              r12 = r5[7];
            case 771:
              handler = 1864;
              r5 = r1[4];
              r5 = r5[8];
              r7 = Reflect.apply(r9, r11, [r7, r12, r5]);
              r5 = 6;
              r1[6] = r5;
              r2 = r8;
              r1[7] = r8;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 816:
              handler = 1864;
              r5 = r1[4];
              r7 = r1[5];
              r9 = r7[43];
              r7 = r5[8];
              r5 = r5[4];
              r7 = Reflect.apply(r9, r10, [r7, r5]);
              r5 = 5;
              r1[6] = r5;
              r2 = r8;
              r1[7] = r8;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 872:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 891:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 900:
              handler = 1864;
              if (r3 === r8) { block = 1184; continue; }
              if (r3 === r4) { block = 1165; continue; }
              r5 = r1[4];
              r5[3] = r0;
              r7 = r5[3];
              if (r7) { block = 1142; continue; }
              r7 = r1[5];
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[9];
              r16 = void 0;
              r9 = Reflect.apply(r10, r16, [r9]);
              r9 = r9.runtimePlatform;
              r12 = "android";
              r9 = Reflect.apply(r9, r16, [r12]);
              r5[4] = r9;
              r13 = globalThis;
              r10 = H.globalValue("Promise");
              r9 = r10.all;
              r11 = r7[27];
              r7 = r5[0];
              r11 = Reflect.apply(r11, r16, [r7]);
              r7 = [];
              r7[0] = r11;
              r11 = r5[4];
              if (r11 === r12) { block = 1055; continue; }
              r11 = r1[4];
              r12 = r11[4];
              r11 = "ios";
              if (r12 === r11) { block = 1055; continue; }
              r14 = H.globalValue("Promise");
              r12 = r14.resolve;
              r11 = [];
              r11 = Reflect.apply(r12, r14, [r11]);
              block = 1103; continue;
            case 1055:
              handler = 1864;
              r12 = r1[4];
              r15 = r1[5];
              r14 = H.globalValue("Promise");
              r13 = r14.all;
              r15 = r15[26];
              r16 = Reflect.apply(r15, r16, []);
              r15 = r16.map;
              r12 = make36222(r12);
              r12 = Reflect.apply(r15, r16, [r12]);
              r11 = Reflect.apply(r13, r14, [r12]);
            case 1103:
              handler = 1864;
              r7[1] = r11;
              r9 = Reflect.apply(r9, r10, [r7]);
              r7 = 4;
              r1[6] = r7;
              r2 = r8;
              r1[7] = r8;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1142:
              handler = 1864;
              r7 = r5[3];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1165:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1184:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1193:
              handler = 1864;
              if (r3 === r8) { block = 1330; continue; }
              if (r3 === r4) { block = 1311; continue; }
              r5 = r1[4];
              r5[2] = r0;
              r7 = r5[2];
              if (r7) { block = 1288; continue; }
              r7 = r1[5];
              r11 = r7[0];
              r9 = r7[1];
              r9 = r9[19];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.checkAppStoreUpdate;
              r7 = r7[19];
              r7 = Reflect.apply(r7, r10, []);
              r9 = Reflect.apply(r9, r10, [r7]);
              r1[6] = r6;
              r2 = r8;
              r1[7] = r8;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1288:
              handler = 1864;
              r7 = r5[2];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1311:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1330:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1339:
              handler = 1864;
              if (r3 === r8) { block = 1592; continue; }
              if (r3 === r4) { block = 1573; continue; }
              r5 = r1[5];
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[15];
              r10 = void 0;
              r5 = Reflect.apply(r7, r10, [r5]);
              r5 = r5.getBetaUpdatesEnabled;
              r5 = Reflect.apply(r5, r10, []);
              r9 = "stable";
              if (!r5) { block = 1401; continue; }
              r9 = "beta";
            case 1401:
              handler = 1864;
              r7 = r1[4];
              r5 = r1[5];
              r7[1] = r9;
              r5 = r5[20];
              r11 = Reflect.apply(r5, r10, []);
              r9 = r1[5];
              r7 = r9[0];
              r5 = r9[1];
              if (r11) { block = 1491; continue; }
              r11 = r5[18];
              r11 = Reflect.apply(r7, r10, [r11]);
              r11 = r11.checkTestflightUpdate;
              r9 = r9[19];
              r9 = Reflect.apply(r9, r10, []);
              r9 = Reflect.apply(r11, r10, [r9]);
              r1[6] = r4;
              r2 = r8;
              r1[7] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 1491:
              handler = 1864;
              r5 = r5[11];
              r5 = Reflect.apply(r7, r10, [r5]);
              r5 = r5.channelIsPaid;
              r7 = Reflect.apply(r5, r10, []);
              r5 = r1[4];
              r8 = r1[5];
              if (r7) { block = 1536; continue; }
              r9 = r8[29];
              r7 = r5[0];
              r7 = Reflect.apply(r9, r10, [r7]);
              block = 1554; continue;
            case 1536:
              handler = 1864;
              r9 = r8[39];
              r8 = r5[0];
              r5 = r5[1];
              r7 = Reflect.apply(r9, r10, [r8, r5]);
            case 1554:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1573:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1592:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1601:
              handler = 1864;
              r5 = 1;
              if (r3 === r5) { block = 1855; continue; }
              if (r3 === r4) { block = 1836; continue; }
              r7 = env.p;
              r1[5] = r7;
              r9 = H.scope(r7);
              r1[4] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r9[6] = r8;
              r9[7] = r8;
              r9[8] = r8;
              r9[9] = r8;
              r9[10] = r8;
              r9[11] = r8;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[16];
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.getLineManifest;
              r11 = Reflect.apply(r9, r8, []);
              r10 = r11.catch;
              r9 = make36221(r8);
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[17];
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r9.updatesEnabledOn;
              r9 = "android";
              r9 = Reflect.apply(r10, r8, [r9]);
              if (r9) { block = 1782; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              return r9;
            case 1782:
              handler = 1864;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[15];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadBetaUpdatesEnabled;
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1836:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1855:
              handler = 1864;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1864:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1875:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1910; continue; }
              if (r3 === r4) { block = 1898; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1898:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1910:
              handler = -1;
              throw r0;
            case 1912:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31110 · ?anon_0_
  function make31110(env) {
    return H.capture(function fn31110(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2005; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1968; continue; }
              handler = 1957;
              r2 = r4;
              r1[9] = r4;
              r8 = r1[8];
              r11 = 0;
              if (r11 === r8) { block = 1591; continue; }
              r5 = 1;
              if (r5 === r8) { block = 265; continue; }
              if (r4 === r8) { block = 226; continue; }
              if (r6 === r8) { block = 184; continue; }
              r7 = 4;
              if (r7 === r8) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 114:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 133:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 142:
              handler = 1957;
              if (r3 === r5) { block = 175; continue; }
              r14 = r0;
              if (!(r3 === r4)) { block = 865; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 175:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 184:
              handler = 1957;
              if (r3 === r5) { block = 217; continue; }
              r12 = r0;
              if (!(r3 === r4)) { block = 845; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 217:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 226:
              handler = 1957;
              if (r3 === r5) { block = 256; continue; }
              if (!(r3 === r4)) { block = 523; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 256:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 265:
              handler = 1957;
              if (r3 === r5) { block = 1582; continue; }
              if (r3 === r4) { block = 1563; continue; }
              r1[1] = r0;
              r7 = r0;
              r10 = H.begin(r7);
              r1[1] = r7;
              r9 = void 0;
              r1[2] = r9;
              r8 = r10;
              step = H.next(r8); if (step) { r7 = step.value; } else { r8 = r7 = void 0; };
              r13 = r8;
              r8 = r13 === r9;
              if (r8) { block = 320; continue; }
              r1[2] = r7;
            case 320:
              handler = 1957;
              r10 = r1[6];
              r7 = r1[2];
              r10[2] = r7;
              r1[2] = r9;
              r15 = r13;
              if (r8) { block = 376; continue; }
              r10 = r1[1];
              r7 = r13;
              step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
              r10 = r7 === r9;
              r8 = r10;
              r15 = r7;
              if (r10) { block = 376; continue; }
              r1[2] = r13;
              r8 = r10;
              r15 = r7;
            case 376:
              handler = 1957;
              r10 = r1[6];
              r7 = r1[2];
              r10[3] = r7;
              r1[2] = r9;
              r7 = r15;
              if (r8) { block = 432; continue; }
              r13 = r1[1];
              r10 = r15;
              step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
              r13 = r10 === r9;
              r8 = r13;
              r7 = r10;
              if (r13) { block = 432; continue; }
              r1[2] = r15;
              r8 = r13;
              r7 = r10;
            case 432:
              handler = 1957;
              r13 = r1[6];
              r10 = r1[2];
              r13[4] = r10;
              if (r8) { block = 450; continue; }
              H.close(r7, false);
            case 450:
              handler = 1957;
              r7 = r1[6];
              r8 = r7[3];
              r8 = r8[0];
              r7[5] = r8;
              r7 = r7[5];
              if (!r7) { block = 523; continue; }
              r7 = r1[6];
              r7 = r7[5];
              r8 = r7.channel;
              r1[3] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 506; continue; }
              r7 = "stable";
              r1[3] = r7;
            case 506:
              handler = 1957;
              r8 = r1[3];
              r7 = "stable";
              if (r8 === r7) { block = 1490; continue; }
            case 523:
              handler = 1957;
              r7 = r1[6];
              r8 = r1[7];
              r13 = r8[0];
              r8 = r8[1];
              r8 = r8[15];
              r10 = void 0;
              r8 = Reflect.apply(r13, r10, [r8]);
              r8 = r8.getBetaUpdatesEnabled;
              r8 = Reflect.apply(r8, r10, []);
              r7[6] = r8;
              r8 = r7[6];
              r7 = r1[6];
              r7 = r7[2];
              if (r8) { block = 592; continue; }
              r8 = r7.slice;
              r8 = Reflect.apply(r8, r7, [r11, r5]);
              block = 595; continue;
            case 592:
              handler = 1957;
              r8 = r7;
            case 595:
              handler = 1957;
              r7 = r1[6];
              r7[7] = r8;
              r8 = r7[6];
              r7 = r7[3];
              if (r8) { block = 627; continue; }
              r8 = r7.slice;
              r8 = Reflect.apply(r8, r7, [r11, r5]);
              block = 630; continue;
            case 627:
              handler = 1957;
              r8 = r7;
            case 630:
              handler = 1957;
              r7 = r1[6];
              r7[8] = r8;
              r8 = r7[6];
              r7 = r7[4];
              if (r8) { block = 662; continue; }
              r8 = r7.slice;
              r13 = Reflect.apply(r8, r7, [r11, r5]);
              block = 665; continue;
            case 662:
              handler = 1957;
              r13 = r7;
            case 665:
              handler = 1957;
              r7 = r1[6];
              r8 = r1[7];
              r7[9] = r13;
              r13 = r8[0];
              r8 = r8[1];
              r8 = r8[21];
              r8 = Reflect.apply(r13, r10, [r8]);
              r13 = r8.pickNewestManifest;
              r8 = r7[8];
              r8 = Reflect.apply(r13, r10, [r8]);
              r7[10] = r8;
              r7 = r7[1];
              r8 = null;
              if (!r7) { block = 762; continue; }
              r7 = r1[6];
              r15 = r1[7];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[21];
              r15 = Reflect.apply(r16, r10, [r15]);
              r15 = r15.pickNewestManifest;
              r7 = r7[9];
              r8 = Reflect.apply(r15, r10, [r7]);
            case 762:
              handler = 1957;
              r7 = r1[6];
              r7[11] = r8;
              r15 = r7[7];
              r8 = r15.some;
              r7 = make36227(r10);
              r7 = Reflect.apply(r8, r15, [r7]);
              if (r7) { block = 829; continue; }
              r7 = r1[6];
              r8 = r7[10];
              if (r8) { block = 829; continue; }
              r8 = r7[11];
              if (r8) { block = 829; continue; }
              r8 = r1[7];
              r8 = r8[25];
              r7 = r7[7];
              r7 = Reflect.apply(r8, r10, [r7]);
              throw r7;
            case 829:
              handler = 1957;
              r7 = r1[6];
              r8 = r7[10];
              r12 = null;
              if (r8) { block = 1446; continue; }
            case 845:
              handler = 1957;
              r8 = r1[6];
              r8[12] = r12;
              r12 = r8[11];
              r14 = null;
              if (r12) { block = 1392; continue; }
            case 865:
              handler = 1957;
              r12 = r1[6];
              r13 = r1[7];
              r12[13] = r14;
              r17 = r13[24];
              r16 = r12[7];
              r15 = void 0;
              r14 = make36228(r15);
              r14 = Reflect.apply(r17, r15, [r16, r14]);
              r12[14] = r14;
              r16 = r12[7];
              r14 = make36229(r15);
              r14 = Reflect.apply(r17, r15, [r16, r14]);
              r12[15] = r14;
              r19 = r13[31];
              r13 = r12[12];
              r14 = null;
              r16 = r13 == r14;
              r12 = void 0;
              if (r16) { block = 945; continue; }
              r12 = r13.kind;
            case 945:
              handler = 1957;
              r17 = "full";
              r18 = null;
              if (!(r12 === r17)) { block = 963; continue; }
              r12 = r1[6];
              r18 = r12[12];
            case 963:
              handler = 1957;
              r12 = r1[6];
              r13 = r12[14];
              r16 = r13 == r14;
              r12 = void 0;
              if (r16) { block = 985; continue; }
              r12 = r13.kind;
            case 985:
              handler = 1957;
              r16 = null;
              if (!(r12 === r17)) { block = 999; continue; }
              r12 = r1[6];
              r16 = r12[14];
            case 999:
              handler = 1957;
              r12 = r1[6];
              r13 = r1[7];
              r16 = Reflect.apply(r19, r15, [r18, r16]);
              r12[16] = r16;
              r19 = r13[32];
              r12 = r12[13];
              r1[4] = r12;
              if (!(r12 == r14)) { block = 1077; continue; }
              r12 = r1[6];
              r12 = r12[12];
              r13 = r12 == r14;
              r16 = void 0;
              if (r13) { block = 1055; continue; }
              r16 = r12.kind;
            case 1055:
              handler = 1957;
              r13 = "ota";
              r12 = null;
              if (!(r16 === r13)) { block = 1073; continue; }
              r13 = r1[6];
              r12 = r13[12];
            case 1073:
              handler = 1957;
              r1[4] = r12;
            case 1077:
              handler = 1957;
              r13 = r1[6];
              r12 = r1[7];
              r18 = r1[4];
              r16 = r13[15];
              r16 = Reflect.apply(r19, r15, [r18, r16]);
              r13[17] = r16;
              r18 = r12[0];
              r16 = r12[1];
              r16 = r16[13];
              r16 = Reflect.apply(r18, r15, [r16]);
              r18 = r16.pickPlatformUpdate;
              r16 = r13[16];
              r13 = r13[17];
              r20 = r12[0];
              r19 = r12[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.parseBuildNumber;
              r12 = r12[19];
              r12 = Reflect.apply(r12, r15, []);
              r12 = Reflect.apply(r19, r15, [r12]);
              r1[5] = r12;
              if (!(r12 == r14)) { block = 1182; continue; }
              r1[5] = r11;
            case 1182:
              handler = 1957;
              r11 = r1[6];
              r12 = r1[5];
              r12 = Reflect.apply(r18, r15, [r16, r13, r12]);
              r11[18] = r12;
              r11 = r11[18];
              if (r11) { block = 1223; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              return r11;
            case 1223:
              handler = 1957;
              r11 = r1[6];
              r11 = r11[18];
              r11 = r11.kind;
              if (!(r11 === r17)) { block = 1331; continue; }
              r16 = r1[6];
              r11 = r1[7];
              r13 = r11[37];
              r12 = r16[18];
              r11 = {manifest: null, platformFull: null};
              r18 = r16[10];
              r11.manifest = r18;
              r18 = r16[14];
              r19 = r18 == r14;
              r16 = void 0;
              if (r19) { block = 1288; continue; }
              r16 = r18.kind;
            case 1288:
              handler = 1957;
              r14 = null;
              if (!(r16 === r17)) { block = 1302; continue; }
              r16 = r1[6];
              r14 = r16[14];
            case 1302:
              handler = 1957;
              r11.platformFull = r14;
              r12 = Reflect.apply(r13, r15, [r12, r11]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 1331:
              handler = 1957;
              r11 = r1[6];
              r12 = r1[7];
              r14 = r12[35];
              r13 = r11[18];
              r12 = r11[15];
              r11 = r11[11];
              r12 = Reflect.apply(r14, r15, [r13, r12, r11]);
              r11 = 5;
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 1392:
              handler = 1957;
              r11 = r1[7];
              r13 = r11[43];
              r12 = r8[11];
              r11 = r8[0];
              r8 = void 0;
              r11 = Reflect.apply(r13, r8, [r12, r11]);
              r8 = 4;
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r11;
              return r8;
            case 1446:
              handler = 1957;
              r8 = r1[7];
              r8 = r8[41];
              r7 = r7[10];
              r8 = Reflect.apply(r8, r10, [r7]);
              r1[8] = r6;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1490:
              handler = 1957;
              r7 = r1[6];
              r8 = r1[7];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[15];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.noteStableRelease;
              r7 = r7[5];
              r7 = r7.buildNumber;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1563:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1582:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1591:
              handler = 1957;
              r5 = 1;
              if (r3 === r5) { block = 1948; continue; }
              if (r3 === r4) { block = 1929; continue; }
              r13 = env.p;
              r1[7] = r13;
              r11 = H.scope(r13);
              r1[6] = r11;
              r14 = r1[0];
              r15 = void 0;
              r11[0] = r15;
              r11[1] = r15;
              r11[2] = r15;
              r11[3] = r15;
              r11[4] = r15;
              r11[5] = r15;
              r11[6] = r15;
              r11[7] = r15;
              r11[8] = r15;
              r11[9] = r15;
              r11[10] = r15;
              r11[11] = r15;
              r11[12] = r15;
              r11[13] = r15;
              r11[14] = r15;
              r11[15] = r15;
              r11[16] = r15;
              r11[17] = r15;
              r11[18] = r15;
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[9];
              r7 = Reflect.apply(r8, r15, [r7]);
              r8 = r7.runtimePlatform;
              r7 = "android";
              r8 = Reflect.apply(r8, r15, [r7]);
              r11[0] = r8;
              r10 = r8 === r7;
              if (r10) { block = 1759; continue; }
              r7 = "ios";
              r10 = r8 === r7;
            case 1759:
              handler = 1957;
              r11[1] = r10;
              r12 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = r13[27];
              r14 = Reflect.apply(r7, r15, [r14]);
              r7 = [];
              r7[0] = r14;
              r17 = H.globalValue("Promise");
              r16 = r17.all;
              r14 = r13[26];
              r19 = Reflect.apply(r14, r15, []);
              r18 = r19.map;
              r13 = make36225(r13);
              r13 = Reflect.apply(r18, r19, [r13]);
              r13 = Reflect.apply(r16, r17, [r13]);
              r7[1] = r13;
              r13 = H.globalValue("Promise");
              if (r10) { block = 1863; continue; }
              r12 = r13.resolve;
              r10 = [];
              r10 = Reflect.apply(r12, r13, [r10]);
              block = 1893; continue;
            case 1863:
              handler = 1957;
              r12 = r13.all;
              r15 = Reflect.apply(r14, r15, []);
              r14 = r15.map;
              r11 = make36226(r11);
              r11 = Reflect.apply(r14, r15, [r11]);
              r10 = Reflect.apply(r12, r13, [r11]);
            case 1893:
              handler = 1957;
              r7[2] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1929:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1948:
              handler = 1957;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1957:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 1968:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 2003; continue; }
              if (r3 === r4) { block = 1991; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1991:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2003:
              handler = -1;
              throw r0;
            case 2005:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31111 · ?anon_0_
  function make31111(env) {
    return H.capture(function fn31111(arg1, arg2, arg3) {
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
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1166; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = "platform";
              r16 = "github";
              r15 = "";
              r14 = "/";
              r12 = "github_manifest";
              r11 = "github_ota";
              r10 = "stable";
              r9 = "android";
              r8 = env.p;
              if (r20 === r7) { block = 1132; continue; }
            case 87:
              handler = 1084;
              r2 = r4;
              r1[12] = r4;
              r20 = r1[11];
              if (r19 === r20) { block = 262; continue; }
              if (r5 === r20) { block = 153; continue; }
              if (r4 === r20) { block = 133; continue; }
              r20 = r1[9];
              r6 = r20;
              r1[10] = r19;
              r21 = r1[5];
              H.close(r21, true);
              throw r20;
            case 133:
              handler = 1084;
              r20 = r1[9];
              r6 = r20;
              r1[10] = r19;
              r21 = r1[3];
              H.close(r21, true);
              throw r20;
            case 153:
              handler = 1084;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r1[4] = r0;
              r21 = r0;
              r20 = H.begin(r21);
              r1[4] = r21;
              r1[3] = r20;
            case 179:
              handler = 1084;
              r21 = r1[4];
              r20 = r1[3];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[3] = r20;
              if (r20 === r18) { block = 629; continue; }
              r20 = r1[7];
              r1[10] = r5;
              r20[5] = r21;
              r21 = r20[4];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r18, [r16, r20]);
              r1[10] = r19;
              block = 179; continue;
            case 234:
              handler = 1084;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 253:
              handler = 1084;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 262:
              handler = 1084;
              if (r3 === r5) { block = 1075; continue; }
              if (r3 === r4) { block = 1056; continue; }
              r1[8] = r8;
              r21 = H.scope(null);
              r1[7] = r21;
              r20 = r1[0];
              r21[0] = r20;
              r22 = r1[1];
              r21[1] = r22;
              r26 = r1[2];
              r21[2] = r18;
              r21[3] = r18;
              r21[4] = r18;
              r21[5] = r18;
              r21[6] = r18;
              r21[7] = r18;
              r22 = r20.downloadUrl;
              if (r22) { block = 362; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r20;
              return r22;
            case 362:
              handler = 1084;
              r23 = r8[0];
              r22 = r8[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.runtimePlatform;
              r24 = Reflect.apply(r22, r18, [r9]);
              r23 = r20.releaseChannel;
              if (r23) { block = 402; continue; }
              r23 = r10;
            case 402:
              handler = 1084;
              r22 = r20.reason;
              r22 = r22 === r11;
              if (r22) { block = 423; continue; }
              r25 = r20.reason;
              r22 = r25 === r12;
            case 423:
              handler = 1084;
              r21[2] = r22;
              r27 = r8[0];
              r25 = r8[1];
              r25 = r25[21];
              r25 = Reflect.apply(r27, r18, [r25]);
              r27 = r25.otaMirrorMatches;
              r25 = {platform: null, runtimeVersion: null, buildNumber: null, checksumSha256: null};
              r25.platform = r24;
              r29 = r8[0];
              r28 = r8[1];
              r28 = r28[8];
              r28 = Reflect.apply(r29, r18, [r28]);
              r28 = r28.RUNTIME_VERSION;
              r25.runtimeVersion = r28;
              r28 = r20.buildNumber;
              r25.buildNumber = r28;
              r28 = r20.checksumSha256;
              r25.checksumSha256 = r28;
              r27 = Reflect.apply(r27, r18, [r26, r25]);
              r25 = null;
              if (!r27) { block = 525; continue; }
              r25 = r26;
            case 525:
              handler = 1084;
              if (r22) { block = 571; continue; }
              r22 = r15;
              if (!r25) { block = 569; continue; }
              r26 = r25.bundleUrl;
              r25 = r26.split;
              r26 = Reflect.apply(r25, r26, [r14]);
              r25 = r26.pop;
              r25 = Reflect.apply(r25, r26, []);
              if (r25) { block = 566; continue; }
              r25 = r15;
            case 566:
              handler = 1084;
              r22 = r25;
            case 569:
              handler = 1084;
              block = 606; continue;
            case 571:
              handler = 1084;
              r25 = r20.downloadUrl;
              r20 = r25.split;
              r25 = Reflect.apply(r20, r25, [r14]);
              r20 = r25.pop;
              r20 = Reflect.apply(r20, r25, []);
              if (r20) { block = 603; continue; }
              r20 = r15;
            case 603:
              handler = 1084;
              r22 = r20;
            case 606:
              handler = 1084;
              r20 = [];
              r21[3] = r20;
              r20 = make36230(r21);
              r21[4] = r20;
              if (r22) { block = 968; continue; }
            case 629:
              handler = 1084;
              r20 = r1[7];
              r21 = r20[2];
              if (!r21) { block = 779; continue; }
              r21 = r1[8];
              r25 = r21[0];
              r21 = r21[1];
              r21 = r21[21];
              r21 = Reflect.apply(r25, r18, [r21]);
              r21 = r21.mirroredApkUrls;
              r20 = r20[0];
              r20 = r20.downloadUrl;
              r20 = Reflect.apply(r21, r18, [r20]);
              r1[6] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[6] = r21;
              r1[5] = r20;
            case 703:
              handler = 1084;
              r21 = r1[6];
              r20 = r1[5];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[5] = r20;
              if (r20 === r18) { block = 755; continue; }
              r20 = r1[7];
              r1[10] = r4;
              r20[6] = r21;
              r21 = r20[4];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r16, r20]);
              r1[10] = r19;
              block = 703; continue;
            case 755:
              handler = 1084;
              r20 = r1[7];
              r21 = r20[4];
              r20 = r20[0];
              r20 = r20.downloadUrl;
              r20 = Reflect.apply(r21, r18, [r16, r20]);
            case 779:
              handler = 1084;
              r20 = r1[7];
              r21 = r20[2];
              if (r21) { block = 796; continue; }
              r21 = r20[0];
              block = 800; continue;
            case 796:
              handler = 1084;
              r21 = r20[1];
            case 800:
              handler = 1084;
              r20[7] = r21;
              r21 = r20[7];
              if (!r21) { block = 922; continue; }
              r21 = r20[7];
              r21 = r21.buildNumber;
              r20 = r20[0];
              r20 = r20.buildNumber;
              if (!(r21 === r20)) { block = 922; continue; }
              r20 = r1[7];
              r21 = r20[7];
              r25 = r21.checksumSha256;
              r21 = r25.toLowerCase;
              r21 = Reflect.apply(r21, r25, []);
              r20 = r20[0];
              r25 = r20.checksumSha256;
              r20 = r25.toLowerCase;
              r20 = Reflect.apply(r20, r25, []);
              if (!(r21 === r20)) { block = 922; continue; }
              r20 = r1[7];
              r20 = r20[7];
              r20 = r20.downloadUrl;
              if (!r20) { block = 922; continue; }
              r20 = r1[7];
              r21 = r20[4];
              r20 = r20[7];
              r20 = r20.downloadUrl;
              r20 = Reflect.apply(r21, r18, [r17, r20]);
            case 922:
              handler = 1084;
              r20 = r1[7];
              r21 = {};
              r32 = r20[0];
              r33 = r21;
              r25 = H.spread(r33, r32);
              r20 = r20[3];
              H.own(r21, "downloadRoutes", r20);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 968:
              handler = 1084;
              r21 = r8[0];
              r20 = r8[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r18, [r20]);
              r21 = r20.selfHostedOtaUrls;
              r25 = r8[0];
              r20 = r8[1];
              r20 = r20[8];
              r20 = Reflect.apply(r25, r18, [r20]);
              r32 = r20.RUNTIME_VERSION;
              r34 = void 0;
              r33 = r24;
              r31 = r23;
              r30 = r22;
              r21 = Reflect.apply(r21, r34, [r33, r32, r31, r30]);
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1056:
              handler = 1084;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1075:
              handler = 1084;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1084:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[9] = r20;
              r20 = r1[10];
              if (r19 === r20) { block = 1123; continue; }
              if (r5 === r20) { block = 1114; continue; }
              r1[11] = r7;
              block = 87; continue;
            case 1114:
              handler = -1;
              r1[11] = r4;
              block = 87; continue;
            case 1123:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1132:
              handler = -1;
              if (r3 === r5) { block = 1164; continue; }
              if (r3 === r4) { block = 1152; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1152:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1164:
              handler = -1;
              throw r0;
            case 1166:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F31112 · ?anon_0_
  function make31112(env) {
    return H.capture(function fn31112(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 1239; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1202; continue; }
              handler = 1191;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r12 = 0;
              if (r12 === r7) { block = 346; continue; }
              r5 = 1;
              if (r5 === r7) { block = 304; continue; }
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r7 = r1[4];
              r9 = r0.map;
              r8 = make36236(r7);
              r8 = Reflect.apply(r9, r0, [r8]);
              r7[9] = r8;
              r9 = r7[5];
              r8 = r7[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r11 = r7[9];
              r9 = r11.forEach;
              r8 = r7[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r11 = r7[8];
              r9 = r11.forEach;
              r8 = r7[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r7[5];
              r8 = r7[2];
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = {};
              r21 = r7[0];
              r22 = r8;
              r9 = H.spread(r22, r21);
              r9 = r7[3];
              r9 = r9.downloadUrl;
              H.own(r8, "downloadUrl", r9);
              r9 = r7[3];
              r9 = r9.checksumSha256;
              H.own(r8, "checksumSha256", r9);
              r9 = r7[3];
              r9 = r9.fileSize;
              H.own(r8, "fileSize", r9);
              r9 = r7[3];
              r9 = r9.chunkManifestUrl;
              H.own(r8, "chunkManifestUrl", r9);
              r7 = r7[4];
              H.own(r8, "downloadRoutes", r7);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 276:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 295:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 304:
              handler = 1191;
              if (r3 === r5) { block = 337; continue; }
              r13 = r0;
              if (!(r3 === r4)) { block = 666; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 337:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 346:
              handler = 1191;
              r5 = 1;
              if (r3 === r5) { block = 1182; continue; }
              if (r3 === r4) { block = 1163; continue; }
              r8 = env.p;
              r1[5] = r8;
              r14 = H.scope(null);
              r1[4] = r14;
              r7 = r1[0];
              r14[0] = r7;
              r11 = r1[1];
              r10 = void 0;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r14[7] = r10;
              r14[8] = r10;
              r14[9] = r10;
              r15 = r7.kind;
              r9 = "full";
              if (!(r15 === r9)) { block = 1144; continue; }
              r19 = make36231(r14);
              r15 = r11.manifest;
              r18 = null;
              if (!r15) { block = 516; continue; }
              r15 = globalThis;
              r16 = H.globalValue("String");
              r15 = r11.manifest;
              r15 = r15.buildNumber;
              r16 = Reflect.apply(r16, r10, [r15]);
              r15 = r11.manifest;
              r15 = r15.apkSha256;
              r15 = Reflect.apply(r19, r10, [r16, r15]);
              r18 = null;
              if (!r15) { block = 516; continue; }
              r18 = r11.manifest;
            case 516:
              handler = 1191;
              r14[1] = r18;
              r15 = r11.platformFull;
              r16 = null;
              if (!r15) { block = 572; continue; }
              r15 = r11.platformFull;
              r17 = r15.buildNumber;
              r15 = r11.platformFull;
              r15 = r15.checksumSha256;
              r15 = Reflect.apply(r19, r10, [r17, r15]);
              r16 = null;
              if (!r15) { block = 572; continue; }
              r16 = r11.platformFull;
            case 572:
              handler = 1191;
              r11 = null;
              if (!r18) { block = 593; continue; }
              r17 = r8[33];
              r15 = r18.apkUrl;
              r11 = Reflect.apply(r17, r10, [r18, r15]);
            case 593:
              handler = 1191;
              r9 = null;
              if (!r16) { block = 607; continue; }
              r15 = r8[34];
              r9 = Reflect.apply(r15, r10, [r16]);
            case 607:
              handler = 1191;
              r14[2] = r9;
              r14 = [];
              r14[0] = r11;
              r14[1] = r9;
              r11 = r14.filter;
              r9 = make36232(r10);
              r9 = Reflect.apply(r11, r14, [r9]);
              r11 = r9.length;
              if (r11 === r12) { block = 1125; continue; }
              r11 = r9.length;
              if (r11 > r5) { block = 1070; continue; }
              r13 = r9[0];
            case 666:
              handler = 1191;
              r11 = r1[4];
              r11[3] = r13;
              r13 = r11[3];
              if (r13) { block = 704; continue; }
              r14 = r11[0];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 704:
              handler = 1191;
              r13 = r1[5];
              r14 = [];
              r11[4] = r14;
              r14 = make36233(r11);
              r11[5] = r14;
              r15 = r13[0];
              r13 = r13[1];
              r14 = r13[16];
              r13 = void 0;
              r14 = Reflect.apply(r15, r13, [r14]);
              r14 = r14.cachedProxyPrefixes;
              r14 = Reflect.apply(r14, r13, []);
              r11[6] = r14;
              r11 = r11[1];
              if (r11) { block = 774; continue; }
              r14 = [];
              block = 967; continue;
            case 774:
              handler = 1191;
              r11 = r1[4];
              r11 = r11[6];
              r11 = r11.length;
              r15 = r1[4];
              if (r11) { block = 890; continue; }
              r16 = r1[5];
              r1[2] = r12;
              r11 = r15[1];
              r17 = r11.apkUrl;
              r11 = [];
              r11[0] = r17;
              r18 = r1[2];
              r17 = 1;
              r17 = r18 + r17;
              r1[2] = r17;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[21];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.mirroredApkUrls;
              r16 = r15[1];
              r16 = r16.apkUrl;
              r21 = Reflect.apply(r17, r13, [r16]);
              r20 = r1[2];
              r22 = r11;
              r16 = H.append(r22, r21, r20);
              r1[2] = r16;
              block = 964; continue;
            case 890:
              handler = 1191;
              r1[3] = r12;
              r12 = r15[1];
              r16 = r12.apkUrl;
              r12 = [];
              r12[0] = r16;
              r17 = r1[3];
              r16 = 1;
              r16 = r17 + r16;
              r1[3] = r16;
              r17 = r15[6];
              r16 = r17.map;
              r15 = make36234(r15);
              r21 = Reflect.apply(r16, r17, [r15]);
              r20 = r1[3];
              r22 = r12;
              r15 = H.append(r22, r21, r20);
              r1[3] = r15;
              r11 = r12;
            case 964:
              handler = 1191;
              r14 = r11;
            case 967:
              handler = 1191;
              r11 = r1[4];
              r12 = r1[5];
              r11[7] = r14;
              r16 = r11[7];
              r15 = r16.map;
              r14 = make36235(r11);
              r14 = Reflect.apply(r15, r16, [r14]);
              r11[8] = r14;
              r14 = r12[0];
              r12 = r12[1];
              r12 = r12[16];
              r12 = Reflect.apply(r14, r13, [r12]);
              r12 = r12.selfHostedApkUrls;
              r11 = r11[0];
              r11 = r11.buildNumber;
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[6] = r4;
              r11 = 1;
              r2 = r11;
              r1[7] = r11;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 1070:
              handler = 1191;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[20];
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = r8.chooseFullRoute;
              r8 = Reflect.apply(r8, r10, [r9]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 1125:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1144:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1163:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1182:
              handler = 1191;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1191:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1202:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1237; continue; }
              if (r3 === r4) { block = 1225; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1225:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1237:
              handler = -1;
              throw r0;
            case 1239:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31113 · ?anon_0_
  function make31113(env) {
    return H.capture(function fn31113(arg1, arg2) {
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
              if (r0 === r4) { block = 1381; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1344; continue; }
              handler = 1333;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r12 = 0;
              if (r12 === r7) { block = 999; continue; }
              r5 = 1;
              if (r5 === r7) { block = 151; continue; }
              if (r4 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              r8 = r0;
              if (!(r3 === r4)) { block = 563; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 112:
              handler = 1333;
              if (r3 === r5) { block = 142; continue; }
              if (!(r3 === r4)) { block = 409; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 142:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 151:
              handler = 1333;
              if (r3 === r5) { block = 990; continue; }
              if (r3 === r4) { block = 971; continue; }
              r1[2] = r0;
              r7 = r0;
              r11 = H.begin(r7);
              r1[2] = r7;
              r9 = void 0;
              r1[3] = r9;
              r10 = r11;
              step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
              r13 = r10;
              r10 = r13 === r9;
              if (r10) { block = 206; continue; }
              r1[3] = r7;
            case 206:
              handler = 1333;
              r11 = r1[5];
              r7 = r1[3];
              r11[1] = r7;
              r1[3] = r9;
              r14 = r13;
              if (r10) { block = 262; continue; }
              r11 = r1[2];
              r7 = r13;
              step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
              r11 = r7 === r9;
              r10 = r11;
              r14 = r7;
              if (r11) { block = 262; continue; }
              r1[3] = r13;
              r10 = r11;
              r14 = r7;
            case 262:
              handler = 1333;
              r11 = r1[5];
              r7 = r1[3];
              r11[2] = r7;
              r1[3] = r9;
              r7 = r14;
              if (r10) { block = 318; continue; }
              r13 = r1[2];
              r11 = r14;
              step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
              r13 = r11 === r9;
              r10 = r13;
              r7 = r11;
              if (r13) { block = 318; continue; }
              r1[3] = r14;
              r10 = r13;
              r7 = r11;
            case 318:
              handler = 1333;
              r13 = r1[5];
              r11 = r1[3];
              r13[3] = r11;
              if (r10) { block = 336; continue; }
              H.close(r7, false);
            case 336:
              handler = 1333;
              r7 = r1[5];
              r11 = r7[0];
              r10 = "stable";
              if (r11 === r10) { block = 360; continue; }
              r11 = r7[3];
              block = 364; continue;
            case 360:
              handler = 1333;
              r11 = r7[2];
            case 364:
              handler = 1333;
              r7[4] = r11;
              r11 = r7[4];
              if (!r11) { block = 409; continue; }
              r7 = r7[4];
              r11 = r7.channel;
              r1[4] = r11;
              r7 = null;
              if (!(r11 == r7)) { block = 398; continue; }
              r1[4] = r10;
            case 398:
              handler = 1333;
              r7 = r1[4];
              if (r7 === r10) { block = 898; continue; }
            case 409:
              handler = 1333;
              r7 = r1[5];
              r10 = r1[6];
              r13 = r10[0];
              r10 = r10[1];
              r11 = r10[15];
              r10 = void 0;
              r11 = Reflect.apply(r13, r10, [r11]);
              r11 = r11.getBetaUpdatesEnabled;
              r11 = Reflect.apply(r11, r10, []);
              r7[5] = r11;
              r11 = r7[5];
              r7 = r1[5];
              r7 = r7[1];
              if (r11) { block = 478; continue; }
              r11 = r7.slice;
              r11 = Reflect.apply(r11, r7, [r12, r5]);
              block = 481; continue;
            case 478:
              handler = 1333;
              r11 = r7;
            case 481:
              handler = 1333;
              r7 = r1[5];
              r7[6] = r11;
              r12 = r7[0];
              r11 = "stable";
              if (r12 === r11) { block = 516; continue; }
              r11 = r7[5];
              if (r11) { block = 516; continue; }
              r12 = r7[3];
              block = 520; continue;
            case 516:
              handler = 1333;
              r12 = r7[2];
            case 520:
              handler = 1333;
              r11 = r1[6];
              r7[7] = r12;
              r13 = r11[24];
              r12 = r7[6];
              r11 = make36238(r10);
              r11 = Reflect.apply(r13, r10, [r12, r11]);
              r7[8] = r11;
              r7 = r7[7];
              r8 = null;
              if (r7) { block = 850; continue; }
            case 563:
              handler = 1333;
              r7 = r1[5];
              r7[9] = r8;
              r8 = r7[9];
              if (!r8) { block = 641; continue; }
              r8 = r7[8];
              if (!r8) { block = 762; continue; }
              r11 = globalThis;
              r13 = H.globalValue("Number");
              r8 = r7[9];
              r8 = r8.buildNumber;
              r12 = void 0;
              r8 = Reflect.apply(r13, r12, [r8]);
              r11 = H.globalValue("Number");
              r7 = r7[8];
              r7 = r7.buildNumber;
              r7 = Reflect.apply(r11, r12, [r7]);
              if (r8 >= r7) { block = 762; continue; }
            case 641:
              handler = 1333;
              r7 = r1[5];
              r8 = r7[8];
              if (r8) { block = 739; continue; }
              r11 = r7[7];
              r8 = null;
              if (r11 === r8) { block = 677; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              return r8;
            case 677:
              handler = 1333;
              r8 = r1[6];
              r11 = globalThis;
              r12 = H.globalValue("Error");
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r13 = void 0;
              r8 = Reflect.apply(r11, r13, [r8]);
              r11 = r8.t;
              r8 = "svc.update.paidManifestMissing";
              r20 = Reflect.apply(r11, r13, [r8]);
              r11 = void 0;
              r21 = r11;
              r8 = Reflect.construct(r12, [r20]);
              r8 = H.isObject(r8) ? r8 : r11;
              throw r8;
            case 739:
              handler = 1333;
              r8 = r7[8];
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 762:
              handler = 1333;
              r7 = r1[5];
              r7 = r7[9];
              r8 = r7.kind;
              r7 = "full";
              if (r8 === r7) { block = 793; continue; }
              r7 = r1[5];
              r8 = r7[9];
              block = 831; continue;
            case 793:
              handler = 1333;
              r7 = r1[5];
              r11 = r1[6];
              r13 = r11[37];
              r12 = r7[9];
              r11 = {manifest: null, platformFull: null};
              r7 = r7[7];
              r11.manifest = r7;
              r7 = void 0;
              r8 = Reflect.apply(r13, r7, [r12, r11]);
            case 831:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 850:
              handler = 1333;
              r7 = r1[5];
              r8 = r1[6];
              r8 = r8[41];
              r7 = r7[7];
              r8 = Reflect.apply(r8, r10, [r7]);
              r1[7] = r6;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 898:
              handler = 1333;
              r7 = r1[5];
              r8 = r1[6];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[15];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.noteStableRelease;
              r7 = r7[4];
              r7 = r7.buildNumber;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 971:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 990:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 999:
              handler = 1333;
              r5 = 1;
              if (r3 === r5) { block = 1324; continue; }
              if (r3 === r4) { block = 1305; continue; }
              r12 = env.p;
              r1[6] = r12;
              r7 = H.scope(null);
              r1[5] = r7;
              r15 = r1[0];
              r13 = r1[1];
              r7[0] = r13;
              r10 = void 0;
              r7[1] = r10;
              r7[2] = r10;
              r7[3] = r10;
              r7[4] = r10;
              r7[5] = r10;
              r7[6] = r10;
              r7[7] = r10;
              r7[8] = r10;
              r7[9] = r10;
              r11 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = r12[27];
              r14 = Reflect.apply(r7, r10, [r15]);
              r7 = [];
              r7[0] = r14;
              r16 = r12[0];
              r14 = r12[1];
              r14 = r14[20];
              r14 = Reflect.apply(r16, r10, [r14]);
              r16 = r14.probePaidManifest;
              r17 = r12[0];
              r14 = r12[1];
              r14 = r14[21];
              r14 = Reflect.apply(r17, r10, [r14]);
              r14 = r14.MANIFEST_TIMEOUT_MS;
              r14 = Reflect.apply(r16, r10, [r15, r13, r14]);
              r7[1] = r14;
              r14 = "stable";
              if (r13 === r14) { block = 1251; continue; }
              r16 = r12[0];
              r13 = r12[1];
              r13 = r13[20];
              r13 = Reflect.apply(r16, r10, [r13]);
              r13 = r13.probePaidManifest;
              r16 = r12[0];
              r12 = r12[1];
              r12 = r12[21];
              r12 = Reflect.apply(r16, r10, [r12]);
              r12 = r12.MANIFEST_TIMEOUT_MS;
              r13 = Reflect.apply(r13, r10, [r15, r14, r12]);
              r12 = r13.catch;
              r10 = make36237(r10);
              r10 = Reflect.apply(r12, r13, [r10]);
              block = 1269; continue;
            case 1251:
              handler = 1333;
              r13 = H.globalValue("Promise");
              r12 = r13.resolve;
              r11 = null;
              r10 = Reflect.apply(r12, r13, [r11]);
            case 1269:
              handler = 1333;
              r7[2] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1305:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1324:
              handler = 1333;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 1333:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 1344:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1379; continue; }
              if (r3 === r4) { block = 1367; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1367:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1379:
              handler = -1;
              throw r0;
            case 1381:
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

  // F31114 · ?anon_0_
  function make31114(env) {
    return H.capture(function fn31114(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 653; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 616; continue; }
              handler = 605;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 496; continue; }
              r7 = 1;
              if (r3 === r7) { block = 487; continue; }
              if (r3 === r4) { block = 468; continue; }
              r8 = r1[4];
              r7 = r1[5];
              r8[1] = r0;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[21];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.manifestUpdate;
              r9 = r8[0];
              r7 = r7[18];
              r7 = Reflect.apply(r7, r11, []);
              r1[2] = r7;
              r8 = null;
              if (!(r7 == r8)) { block = 194; continue; }
              r7 = r1[5];
              r13 = r7[0];
              r12 = r7[1];
              r12 = r12[12];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.parseBuildNumber;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r7 = Reflect.apply(r13, r11, [r7]);
              r7 = r7.APP_BUILD_NUMBER;
              r7 = Reflect.apply(r12, r11, [r7]);
              r1[2] = r7;
            case 194:
              handler = 605;
              r7 = r1[2];
              r1[1] = r7;
              if (!(r7 == r8)) { block = 210; continue; }
              r1[1] = r5;
            case 210:
              handler = 605;
              r7 = {nativeBuildNumber: null, appliedOtaBuild: null, runtimeVersion: null};
              r5 = r1[4];
              r12 = r1[5];
              r13 = r1[1];
              r7.nativeBuildNumber = r13;
              r13 = r5[1];
              r7.appliedOtaBuild = r13;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[8];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.RUNTIME_VERSION;
              r7.runtimeVersion = r12;
              r7 = Reflect.apply(r10, r11, [r9, r7]);
              r5[2] = r7;
              r5 = r5[2];
              if (r5) { block = 303; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 303:
              handler = 605;
              r5 = r1[4];
              r7 = {kind: null, versionName: null, buildNumber: null, fileSize: null, releaseNotes: null, checksumSha256: null, downloadUrl: null, chunkManifestUrl: null, forceUpdate: false, updatePolicy: "suggested", otaId: null, releaseChannel: null, reason: "github_manifest", minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: ""};
              r9 = r5[2];
              r9 = r9.kind;
              r7.kind = r9;
              r9 = r5[2];
              r9 = r9.versionName;
              r7.versionName = r9;
              r9 = r5[2];
              r9 = r9.buildNumber;
              r7.buildNumber = r9;
              r9 = r5[2];
              r9 = r9.fileSize;
              r7.fileSize = r9;
              r9 = r5[0];
              r9 = r9.releaseNotes;
              r7.releaseNotes = r9;
              r9 = r5[2];
              r9 = r9.checksumSha256;
              r7.checksumSha256 = r9;
              r9 = r5[2];
              r9 = r9.downloadUrl;
              r7.downloadUrl = r9;
              r5 = r5[0];
              r5 = r5.channel;
              r1[3] = r5;
              if (!(r5 == r8)) { block = 441; continue; }
              r5 = "stable";
              r1[3] = r5;
            case 441:
              handler = 605;
              r5 = r1[3];
              r7.releaseChannel = r5;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 468:
              handler = 605;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 487:
              handler = 605;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 496:
              handler = 605;
              r5 = 1;
              if (r3 === r5) { block = 596; continue; }
              if (r3 === r4) { block = 577; continue; }
              r7 = env.p;
              r1[5] = r7;
              r9 = H.scope(null);
              r1[4] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7[50];
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 577:
              handler = 605;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 596:
              handler = 605;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 605:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 616:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 639; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 639:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 651:
              handler = -1;
              throw r0;
            case 653:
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

  // F31115 · ?anon_0_
  function make31115(env) {
    return H.capture(function fn31115(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 765; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 728; continue; }
              handler = 717;
              r2 = r4;
              r1[10] = r4;
              r7 = r1[9];
              r5 = 0;
              if (r5 === r7) { block = 480; continue; }
              r7 = 1;
              if (r3 === r7) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r8 = r1[4];
              r7 = r1[6];
              H.own(r8, "appliedOtaBuild", r0);
              r7 = r7[18];
              r11 = void 0;
              r7 = Reflect.apply(r7, r11, []);
              r1[3] = r7;
              r8 = null;
              if (!(r7 == r8)) { block = 169; continue; }
              r7 = r1[6];
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[12];
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r9.parseBuildNumber;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = r7.APP_BUILD_NUMBER;
              r7 = Reflect.apply(r9, r11, [r7]);
              r1[3] = r7;
            case 169:
              handler = 717;
              r7 = r1[3];
              r1[2] = r7;
              if (!(r7 == r8)) { block = 185; continue; }
              r1[2] = r5;
            case 185:
              handler = 717;
              r10 = r1[4];
              r9 = r1[5];
              r7 = r1[8];
              r5 = r1[7];
              r12 = r1[2];
              H.own(r10, "nativeBuildNumber", r12);
              r7 = Reflect.apply(r7, r11, [r9, r10]);
              r5[1] = r7;
              r5 = r5[1];
              if (r5) { block = 243; continue; }
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 243:
              handler = 717;
              r5 = r1[7];
              r7 = {};
              r13 = r5[1];
              r14 = r7;
              r9 = H.spread(r14, r13);
              r9 = r5[0];
              r9 = r9.releaseNotes;
              H.own(r7, "releaseNotes", r9);
              r9 = false;
              H.own(r7, "forceUpdate", r9);
              r9 = "suggested";
              H.own(r7, "updatePolicy", r9);
              H.own(r7, "otaId", r8);
              r9 = r5[0];
              r9 = r9.channel;
              H.own(r7, "releaseChannel", r9);
              r9 = "github_ota";
              H.own(r7, "reason", r9);
              H.own(r7, "minNativeBuildNumber", r8);
              H.own(r7, "chunkManifestUrl", r8);
              H.own(r7, "assetsManifestUrl", r8);
              H.own(r7, "assetBaseUrl", r8);
              H.own(r7, "assetsSha256", r8);
              r8 = "";
              H.own(r7, "assetQuerySuffix", r8);
              r8 = r5[0];
              r8 = r8.assetsUrl;
              H.own(r7, "assetsBundleUrl", r8);
              r8 = r5[0];
              r8 = r8.assetsSha256;
              H.own(r7, "assetsBundleSha256", r8);
              r8 = r5[0];
              r8 = r8.bundleSignature;
              H.own(r7, "bundleSignature", r8);
              r5 = r5[0];
              r5 = r5.signatureKeyId;
              H.own(r7, "signatureKeyId", r5);
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 452:
              handler = 717;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 471:
              handler = 717;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 480:
              handler = 717;
              r5 = 1;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 689; continue; }
              r7 = env.p;
              r1[6] = r7;
              r11 = H.scope(null);
              r1[7] = r11;
              r10 = r1[0];
              r11[0] = r10;
              r9 = r1[1];
              r8 = void 0;
              r11[1] = r8;
              r12 = r7[0];
              r11 = r7[1];
              r11 = r11[22];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.hasOtaSigningKey;
              if (!r11) { block = 582; continue; }
              r11 = r10.bundleSignature;
              if (r11) { block = 582; continue; }
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              return r11;
            case 582:
              handler = 717;
              r12 = r7[0];
              r11 = r7[1];
              r11 = r11[21];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.otaManifestUpdate;
              r1[8] = r11;
              r1[5] = r10;
              r10 = {};
              r1[4] = r10;
              H.own(r10, "platform", r9);
              r11 = r7[0];
              r9 = r7[1];
              r9 = r9[8];
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.RUNTIME_VERSION;
              H.own(r10, "runtimeVersion", r9);
              r7 = r7[50];
              r7 = Reflect.apply(r7, r8, []);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 689:
              handler = 717;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 708:
              handler = 717;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 717:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 728:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 763; continue; }
              if (r3 === r4) { block = 751; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 751:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 763:
              handler = -1;
              throw r0;
            case 765:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F31116 · ?anon_0_
  function make31116(env) {
    return H.capture(function fn31116() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 745; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/current/current.json";
              r11 = "";
              r10 = "utf8";
              r9 = true;
              if (r6 === r7) { block = 711; continue; }
            case 69:
              handler = 683;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r16 === r6) { block = 551; continue; }
              if (r5 === r6) { block = 532; continue; }
              if (r3 === r5) { block = 523; continue; }
              if (r3 === r4) { block = 500; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r17 = r6[0];
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[1] = r17;
              r6 = r6[1];
              r6 = r6.version;
              r18 = r11;
              if (!(typeof r6 === "string")) { block = 173; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.version;
            case 173:
              handler = 683;
              r17 = {version: null, buildNumber: null, runtimeVersion: null, otaId: null, sha256: null, activated: null, appliedAt: null};
              r6 = r1[0];
              r17.version = r18;
              r6 = r6[1];
              r6 = r6.buildNumber;
              r18 = r11;
              if (!(typeof r6 === "string")) { block = 226; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.buildNumber;
            case 226:
              handler = 683;
              r6 = r1[0];
              r17.buildNumber = r18;
              r6 = r6[1];
              r6 = r6.runtimeVersion;
              r18 = r11;
              if (!(typeof r6 === "string")) { block = 269; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.runtimeVersion;
            case 269:
              handler = 683;
              r6 = r1[0];
              r17.runtimeVersion = r18;
              r6 = r6[1];
              r6 = r6.otaId;
              r18 = null;
              if (!(typeof r6 === "number")) { block = 370; continue; }
              r6 = r1[0];
              r20 = H.globalValue("Number");
              r19 = r20.isSafeInteger;
              r6 = r6[1];
              r6 = r6.otaId;
              r6 = Reflect.apply(r19, r20, [r6]);
              r18 = null;
              if (!r6) { block = 370; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.otaId;
              r6 = r6 > r16;
              r18 = null;
              if (!r6) { block = 370; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.otaId;
            case 370:
              handler = 683;
              r6 = r1[0];
              r17.otaId = r18;
              r6 = r6[1];
              r6 = r6.sha256;
              r18 = r11;
              if (!(typeof r6 === "string")) { block = 413; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.sha256;
            case 413:
              handler = 683;
              r6 = r1[0];
              r17.sha256 = r18;
              r18 = r6[1];
              r18 = r18.activated;
              r18 = r18 === r9;
              r17.activated = r18;
              r6 = r6[1];
              r18 = r6.appliedAt;
              r6 = 0;
              if (!(typeof r18 === "number")) { block = 473; continue; }
              r18 = r1[0];
              r18 = r18[1];
              r6 = r18.appliedAt;
            case 473:
              handler = 683;
              r17.appliedAt = r6;
              r1[2] = r16;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 500:
              handler = 683;
              r1[2] = r16;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 523:
              handler = 683;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 532:
              handler = 683;
              r1[2] = r16;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 551:
              handler = 683;
              if (r3 === r5) { block = 674; continue; }
              if (r3 === r4) { block = 655; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r1[2] = r5;
              r6 = r15[5];
              r6 = r6.default;
              r18 = r6.fs;
              r17 = r18.readFile;
              r19 = r15[7];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r11, [r19, r12]);
              r17 = Reflect.apply(r17, r18, [r6, r10]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 655:
              handler = 683;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 674:
              handler = 683;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 683:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 702; continue; }
              r1[1] = r5;
              block = 69; continue;
            case 702:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 711:
              handler = -1;
              if (r3 === r5) { block = 743; continue; }
              if (r3 === r4) { block = 731; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 731:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 743:
              handler = -1;
              throw r0;
            case 745:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31117 · ?anon_0_
  function make31117(env) {
    return H.capture(function fn31117() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 282; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 245; continue; }
              handler = 234;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r8 = r5[0];
              r7 = null;
              if (!r8) { block = 94; continue; }
              r5 = r5[0];
              r7 = r5.otaId;
            case 94:
              handler = 234;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 113:
              handler = 234;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 234;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 141:
              handler = 234;
              r5 = 1;
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r7 = H.scope(null);
              r1[0] = r7;
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[46];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 206:
              handler = 234;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 225:
              handler = 234;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 234:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 245:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 268; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 268:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 280:
              handler = -1;
              throw r0;
            case 282:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31118 · ?anon_0_
  function make31118(env) {
    return H.capture(function fn31118() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 531; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 494; continue; }
              handler = 483;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r7 = 0;
              if (r7 === r5) { block = 374; continue; }
              r5 = 1;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r8 = r1[2];
              r8[0] = r0;
              r9 = r8[0];
              r5 = null;
              r10 = null;
              if (!r9) { block = 139; continue; }
              r9 = r1[3];
              r12 = r9[0];
              r9 = r9[1];
              r9 = r9[12];
              r11 = void 0;
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r9.parseBuildNumber;
              r8 = r8[0];
              r8 = r8.buildNumber;
              r10 = Reflect.apply(r9, r11, [r8]);
            case 139:
              handler = 483;
              r9 = r1[2];
              r8 = r1[3];
              r9[1] = r10;
              r8 = r8[15];
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, []);
              r10 = r8 == r5;
              if (r10) { block = 176; continue; }
              r9 = r8.embeddedJsBuild;
            case 176:
              handler = 483;
              r8 = r1[2];
              r8[2] = r9;
              r10 = r8[2];
              r9 = null;
              if (!(typeof r10 === "number")) { block = 251; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Number");
              r10 = r11.isSafeInteger;
              r8 = r8[2];
              r8 = Reflect.apply(r10, r11, [r8]);
              r9 = null;
              if (!r8) { block = 251; continue; }
              r8 = r1[2];
              r8 = r8[2];
              r8 = r8 > r7;
              r9 = null;
              if (!r8) { block = 251; continue; }
              r8 = r1[2];
              r9 = r8[2];
            case 251:
              handler = 483;
              r8 = r1[2];
              r8[3] = r9;
              r9 = globalThis;
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r8 = r8[1];
              r1[0] = r8;
              if (!(r8 == r5)) { block = 288; continue; }
              r1[0] = r7;
            case 288:
              handler = 483;
              r11 = r1[2];
              r8 = r1[0];
              r11 = r11[3];
              r1[1] = r11;
              if (!(r11 == r5)) { block = 312; continue; }
              r1[1] = r7;
            case 312:
              handler = 483;
              r7 = r1[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              if (r7) { block = 327; continue; }
              r7 = null;
            case 327:
              handler = 483;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 346:
              handler = 483;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 365:
              handler = 483;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 374:
              handler = 483;
              r5 = 1;
              if (r3 === r5) { block = 474; continue; }
              if (r3 === r4) { block = 455; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r7 = r7[46];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 455:
              handler = 483;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 474:
              handler = 483;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 483:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 494:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 517; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 517:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 529:
              handler = -1;
              throw r0;
            case 531:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31119 · ?anon_0_
  function make31119(env) {
    return H.capture(function fn31119(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 884; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r13 = env.p;
              r12 = globalThis;
              r11 = "/api/sdk/ota-events";
              r10 = "";
              r9 = 4;
              r8 = null;
              if (r6 === r7) { block = 850; continue; }
            case 66:
              handler = 822;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r15 === r6) { block = 691; continue; }
              if (r5 === r6) { block = 207; continue; }
              if (r4 === r6) { block = 165; continue; }
              if (r7 === r6) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 110; continue; }
              r1[6] = r15;
              block = 146; continue;
            case 110:
              handler = 822;
              r1[6] = r15;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 133:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 142:
              handler = 822;
              r1[6] = r15;
            case 146:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 165:
              handler = 822;
              if (r3 === r5) { block = 198; continue; }
              r19 = r0;
              if (!(r3 === r4)) { block = 302; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 198:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 207:
              handler = 822;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 663; continue; }
              r6 = r1[4];
              r16 = r1[5];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r14, [r16]);
              r16 = r16.normalizeServer;
              r1[3] = r16;
              r19 = r6[0];
              if (r19) { block = 302; continue; }
              r6 = r1[5];
              r6 = r6[11];
              r16 = Reflect.apply(r6, r14, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 302:
              handler = 822;
              r18 = r1[3];
              r6 = r1[4];
              r17 = r1[5];
              r20 = r17[0];
              r16 = r17[1];
              r16 = r16[7];
              r16 = Reflect.apply(r20, r14, [r16]);
              r16 = r16.t;
              r16 = Reflect.apply(r18, r14, [r19, r16]);
              r6[3] = r16;
              r16 = {package_id: null, platform: null, event: null};
              r18 = r17[16];
              r18 = Reflect.apply(r18, r14, []);
              r16.package_id = r18;
              r17 = r17[14];
              r17 = Reflect.apply(r17, r14, []);
              r16.platform = r17;
              r17 = r6[1];
              r16.event = r17;
              r6[4] = r16;
              r16 = r6[2];
              r17 = r16.otaId;
              r6[5] = r17;
              r17 = r16.deviceId;
              r6[6] = r17;
              r17 = r16.nativeBuildNumber;
              r6[7] = r17;
              r16 = r16.detail;
              r6[8] = r16;
              r6 = r6[5];
              if (r6 === r14) { block = 470; continue; }
              r6 = r1[4];
              r16 = r6[5];
              if (r16 === r8) { block = 470; continue; }
              r16 = r6[4];
              r6 = r6[5];
              r16.ota_id = r6;
            case 470:
              handler = 822;
              r6 = r1[4];
              r16 = r6[6];
              if (!r16) { block = 495; continue; }
              r16 = r6[4];
              r6 = r6[6];
              r16.device_id = r6;
            case 495:
              handler = 822;
              r6 = r1[4];
              r16 = r6[7];
              if (!r16) { block = 520; continue; }
              r16 = r6[4];
              r6 = r6[7];
              r16.native_build_number = r6;
            case 520:
              handler = 822;
              r6 = r1[4];
              r16 = r6[8];
              if (!r16) { block = 545; continue; }
              r16 = r6[4];
              r6 = r6[8];
              r16.detail = r6;
            case 545:
              handler = 822;
              r18 = r1[4];
              r6 = r1[5];
              r1[6] = r5;
              r17 = r6[10];
              r16 = r18[3];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r16 = Reflect.apply(r6, r10, [r16, r11]);
              r6 = {method: "POST", headers: null, body: null};
              r19 = {"content-type": "application/json"};
              r6.headers = r19;
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r18 = r18[4];
              r18 = Reflect.apply(r19, r20, [r18]);
              r6.body = r18;
              r16 = Reflect.apply(r17, r14, [r16, r6]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 663:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 682:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 691:
              handler = 822;
              if (r3 === r5) { block = 813; continue; }
              if (r3 === r4) { block = 794; continue; }
              r1[5] = r13;
              r6 = H.scope(null);
              r1[4] = r6;
              r6[2] = r14;
              r16 = r1[0];
              r6[0] = r16;
              r16 = r1[1];
              r6[1] = r16;
              r16 = r1[2];
              if (!(r16 === r14)) { block = 743; continue; }
              r16 = {};
            case 743:
              handler = 822;
              r6[2] = r16;
              r6[3] = r14;
              r6[4] = r14;
              r6[5] = r14;
              r6[6] = r14;
              r6[7] = r14;
              r6[8] = r14;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 794:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 813:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 822:
              handler = -1;
              r6 = caught;
              r16 = r1[6];
              if (r15 === r16) { block = 841; continue; }
              r1[7] = r7;
              block = 66; continue;
            case 841:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 850:
              handler = -1;
              if (r3 === r5) { block = 882; continue; }
              if (r3 === r4) { block = 870; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 870:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 882:
              handler = -1;
              throw r0;
            case 884:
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

  // F36218
  function make36218(env) {
    return H.capture(function fn36218(arg1) {
      return arg1 === "..";
    }, env);
  }

  // F36219
  function make36219(env) {
    return H.capture(function fn36219() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38176(scope));
    }, env);
  }

  // F36220
  function make36220(env) {
    return H.capture(function fn36220() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38177(scope));
    }, env);
  }

  // F36221
  function make36221(env) {
    return H.capture(function fn36221() {
      return void 0;
    }, env);
  }

  // F36222
  function make36222(env) {
    return H.capture(function fn36222(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_probeOtaManifest = value4.probeOtaManifest;
      const value5 = env[4];
      const value6 = value2[8];
      const value7 = value(value6);
      const get_RUNTIME_VERSION = value7.RUNTIME_VERSION;
      const value8 = value2[21];
      const value9 = value(value8);
      const get_MANIFEST_TIMEOUT_MS = value9.MANIFEST_TIMEOUT_MS;
      return get_probeOtaManifest(value5, arg1, get_RUNTIME_VERSION, get_MANIFEST_TIMEOUT_MS);
    }, env);
  }

  // F36223
  function make36223(env) {
    return H.capture(function fn36223(arg1) {
      return arg1.info;
    }, env);
  }

  // F36224
  function make36224(env) {
    return H.capture(function fn36224(arg1) {
      return arg1.ok;
    }, env);
  }

  // F36225
  function make36225(env) {
    return H.capture(function fn36225(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_probeGithub = value4.probeGithub;
      const value5 = value2[21];
      const value6 = value(value5);
      const get_MANIFEST_TIMEOUT_MS = value6.MANIFEST_TIMEOUT_MS;
      return get_probeGithub(arg1, get_MANIFEST_TIMEOUT_MS);
    }, env);
  }

  // F36226
  function make36226(env) {
    return H.capture(function fn36226(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_probeOtaManifest = value4.probeOtaManifest;
      const value5 = env[0];
      const value6 = value2[8];
      const value7 = value(value6);
      const get_RUNTIME_VERSION = value7.RUNTIME_VERSION;
      const value8 = value2[21];
      const value9 = value(value8);
      const get_MANIFEST_TIMEOUT_MS = value9.MANIFEST_TIMEOUT_MS;
      return get_probeOtaManifest(value5, arg1, get_RUNTIME_VERSION, get_MANIFEST_TIMEOUT_MS);
    }, env);
  }

  // F36227
  function make36227(env) {
    return H.capture(function fn36227(arg1) {
      return arg1.ok;
    }, env);
  }

  // F36228
  function make36228(env) {
    return H.capture(function fn36228(arg1) {
      return arg1.full;
    }, env);
  }

  // F36229
  function make36229(env) {
    return H.capture(function fn36229(arg1) {
      return arg1.ota;
    }, env);
  }

  // F36230 · push
  function make36230(env) {
    return H.capture(function push(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = H.scope(null);
      r5 = arg2;
      r1[0] = r5;
      r3 = r4[3];
      r2 = r3.some;
      r1 = make38178(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r6 = arg1;
        r2 = r3.push;
        r1 = {origin: null, buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
        r1.origin = r6;
        r4 = r4[0];
        r6 = r4.buildNumber;
        r1.buildNumber = r6;
        r1.downloadUrl = r5;
        r5 = r4.fileSize;
        r1.fileSize = r5;
        r4 = r4.checksumSha256;
        r1.checksumSha256 = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36231 · samePackage
  function make36231(env) {
    return H.capture(function samePackage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r2 = r2[0];
      r4 = r2.buildNumber;
      r3 = arg1;
      r0 = r3 === r4;
      if (r0) {
        r4 = arg2;
        r3 = r4.toLowerCase;
        r3 = Reflect.apply(r3, r4, []);
        r4 = r2.checksumSha256;
        r2 = r4.toLowerCase;
        r2 = Reflect.apply(r2, r4, []);
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36232
  function make36232(env) {
    return H.capture(function fn36232(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F36233 · push
  function make36233(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r1 = env;
      r5 = r1[4];
      r4 = r5.some;
      r2 = make38179(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(r2)) {
        r2 = r1[4];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F36234
  function make36234(env) {
    return H.capture(function fn36234(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\/+$", "");
      const value2 = Reflect.apply(get_replace, arg1, [value, ""]);
      const value3 = env[1];
      const get_apkUrl = value3.apkUrl;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, "/", get_apkUrl]);
    }, env);
  }

  // F36235
  function make36235(env) {
    return H.capture(function fn36235(arg1) {
      const value = env[1];
      const value2 = {origin: "github", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
      const global_String = H.globalValue("String");
      const get_buildNumber = value.buildNumber;
      const value3 = global_String(get_buildNumber);
      value2.buildNumber = value3;
      value2.downloadUrl = arg1;
      const get_apkSize = value.apkSize;
      value2.fileSize = get_apkSize;
      const get_apkSha256 = value.apkSha256;
      const get_toLowerCase = get_apkSha256.toLowerCase;
      const value4 = Reflect.apply(get_toLowerCase, get_apkSha256, []);
      value2.checksumSha256 = value4;
      return value2;
    }, env);
  }

  // F36236
  function make36236(env) {
    return H.capture(function fn36236(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = {origin: "github", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
      r3 = env;
      r3 = r3[0];
      r4 = r3.buildNumber;
      r2.buildNumber = r4;
      r2.downloadUrl = r5;
      r4 = r3.fileSize;
      r2.fileSize = r4;
      r3 = r3.checksumSha256;
      r2.checksumSha256 = r3;
      r4 = r5.endsWith;
      r3 = "/app-release.apk";
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = null;
      if (r4) {
        r4 = r5.slice;
        r0 = -16;
        r1 = 0;
        r7 = Reflect.apply(r4, r5, [r1, r0]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "/chunk-manifest.json";
        r4 = "";
        r3 = Reflect.apply(r6, r4, [r7, r5]);
      }
      r2.chunkManifestUrl = r3;
      return r2;
    }, env);
  }

  // F36237
  function make36237(env) {
    return H.capture(function fn36237() {
      return null;
    }, env);
  }

  // F36238
  function make36238(env) {
    return H.capture(function fn36238(arg1) {
      return arg1.ota;
    }, env);
  }

  // F38176 · ?anon_0_
  function make38176(env) {
    return H.capture(function fn38176() {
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
              r5 = 0;
              if (r5 === r7) { block = 412; continue; }
              r5 = 1;
              if (r5 === r7) { block = 219; continue; }
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 191; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 104; continue; }
              r7 = r7[1];
              r8 = r7.data;
            case 104:
              handler = 639;
              if (r8) { block = 109; continue; }
              r8 = {};
            case 109:
              handler = 639;
              r7 = r1[0];
              r7[2] = r8;
              r7 = r7[2];
              r9 = r7.has_update;
              r7 = true;
              r8 = null;
              if (!(r9 === r7)) { block = 172; continue; }
              r9 = r1[0];
              r7 = r1[1];
              r10 = r7.p;
              r12 = r10[45];
              r11 = r9[2];
              r10 = r7[1];
              r9 = r7[0];
              r7 = void 0;
              r8 = Reflect.apply(r12, r7, [r11, r10, r9]);
            case 172:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 191:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 210:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 219:
              handler = 639;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[0];
              if (r8) { block = 343; continue; }
              r8 = r1[1];
              r9 = globalThis;
              r10 = H.globalValue("Error");
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r12 = void 0;
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.t;
              r9 = {status: null};
              r8 = r7[0];
              r8 = r8.status;
              r9.status = r8;
              r8 = "svc.update.checkFullFailed";
              r16 = Reflect.apply(r11, r12, [r8, r9]);
              r9 = void 0;
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 343:
              handler = 639;
              r8 = r7[0];
              r7 = r8.json;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 384:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 403:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 412:
              handler = 639;
              r5 = 1;
              if (r3 === r5) { block = 630; continue; }
              if (r3 === r4) { block = 611; continue; }
              r8 = env.p;
              r1[1] = r8;
              r7 = H.scope(null);
              r1[0] = r7;
              r10 = void 0;
              r7[0] = r10;
              r7[1] = r10;
              r7[2] = r10;
              r7 = globalThis;
              r12 = H.globalValue("URLSearchParams");
              r9 = {};
              r15 = r8[4];
              r16 = r9;
              r11 = H.spread(r16, r15);
              r11 = r8[2];
              H.own(r9, "build_number", r11);
              r11 = void 0;
              r17 = r11;
              r16 = r9;
              r9 = Reflect.construct(r12, [r16]);
              r11 = H.isObject(r9) ? r9 : r11;
              r9 = r8.p;
              r9 = r9[10];
              r13 = r8[1];
              r8 = r11.toString;
              r12 = Reflect.apply(r8, r11, []);
              r7 = H.globalValue("HermesInternal");
              r11 = r7.concat;
              r8 = "/api/sdk/check-update?";
              r7 = "";
              r8 = Reflect.apply(r11, r7, [r13, r8, r12]);
              r7 = {headers: null};
              r11 = {accept: "application/json"};
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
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

  // F38177 · ?anon_0_
  function make38177(env) {
    return H.capture(function fn38177() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 1298; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1261; continue; }
              handler = 1250;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r9 = 0;
              if (r9 === r7) { block = 1025; continue; }
              r5 = 1;
              if (r5 === r7) { block = 746; continue; }
              if (r4 === r7) { block = 553; continue; }
              if (r3 === r5) { block = 544; continue; }
              if (r3 === r4) { block = 525; continue; }
              r7 = r1[0];
              r7[5] = r0;
              r8 = r7[5];
              if (!r8) { block = 114; continue; }
              r7 = r7[5];
              r8 = r7.data;
            case 114:
              handler = 1250;
              if (r8) { block = 119; continue; }
              r8 = {};
            case 119:
              handler = 1250;
              r7 = r1[0];
              r7[6] = r8;
              r7 = r7[6];
              r8 = r7.has_update;
              r7 = true;
              if (!(r8 === r7)) { block = 510; continue; }
              r7 = r1[0];
              r7 = r7[6];
              r8 = r7.update_type;
              r7 = "ota";
              if (!(r8 === r7)) { block = 510; continue; }
              r7 = r1[0];
              r7 = r7[6];
              r7 = r7.version;
              if (!r7) { block = 210; continue; }
              r7 = r1[0];
              r7 = r7[6];
              r7 = r7.version;
              if (typeof r7 === "object") { block = 214; continue; }
            case 210:
              handler = 1250;
              r10 = {};
              block = 227; continue;
            case 214:
              handler = 1250;
              r7 = r1[0];
              r7 = r7[6];
              r10 = r7.version;
            case 227:
              handler = 1250;
              r7 = r1[0];
              r8 = r1[1];
              r7[7] = r10;
              r8 = r8.p;
              r10 = r8[18];
              r12 = void 0;
              r10 = Reflect.apply(r10, r12, []);
              r7[8] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r10, r12, [r8]);
              r10 = r8.parseBuildNumber;
              r8 = r7[7];
              r8 = r8.build_number;
              r8 = Reflect.apply(r10, r12, [r8]);
              r7[9] = r8;
              r7 = r7[8];
              r10 = null;
              if (r7 === r10) { block = 336; continue; }
              r7 = r1[0];
              r8 = r7[9];
              if (r8 === r10) { block = 336; continue; }
              r8 = r7[9];
              r7 = r7[8];
              if (r8 <= r7) { block = 495; continue; }
            case 336:
              handler = 1250;
              r8 = r1[0];
              r7 = r8[2];
              if (!(r7 === r10)) { block = 445; continue; }
              r7 = r8[8];
              if (r7 === r10) { block = 391; continue; }
              r7 = r8[9];
              if (r7 === r10) { block = 391; continue; }
              r10 = r8[8];
              r7 = r8[9];
              if (r10 < r7) { block = 391; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 391:
              handler = 1250;
              r10 = r1[0];
              r7 = r1[1];
              r11 = r7.p;
              r13 = r11[52];
              r11 = r10[7];
              r10 = r7[1];
              r7 = r7[0];
              r10 = Reflect.apply(r13, r12, [r11, r10, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r10;
              return r7;
            case 445:
              handler = 1250;
              r7 = r1[1];
              r10 = r7.p;
              r11 = r10[52];
              r10 = r8[7];
              r8 = r7[1];
              r7 = r7[0];
              r8 = Reflect.apply(r11, r12, [r10, r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 495:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 510:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 525:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 544:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 553:
              handler = 1250;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 718; continue; }
              r7 = r1[0];
              r7[4] = r0;
              r7 = r7[4];
              r8 = r7.ok;
              r7 = r1[0];
              if (r8) { block = 677; continue; }
              r8 = r1[1];
              r10 = globalThis;
              r11 = H.globalValue("Error");
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r13 = void 0;
              r8 = Reflect.apply(r10, r13, [r8]);
              r12 = r8.t;
              r10 = {status: null};
              r8 = r7[4];
              r8 = r8.status;
              r10.status = r8;
              r8 = "svc.update.checkOtaFailed";
              r17 = Reflect.apply(r12, r13, [r8, r10]);
              r10 = void 0;
              r18 = r10;
              r8 = Reflect.construct(r11, [r17]);
              r8 = H.isObject(r8) ? r8 : r10;
              throw r8;
            case 677:
              handler = 1250;
              r8 = r7[4];
              r7 = r8.json;
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 718:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 737:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 746:
              handler = 1250;
              if (r3 === r5) { block = 1016; continue; }
              if (r3 === r4) { block = 997; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[1] = r0;
              r7 = r7.p;
              r7 = r7[17];
              r10 = void 0;
              r7 = Reflect.apply(r7, r10, []);
              r8[2] = r7;
              r7 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.max;
              r12 = r8[1];
              if (r12) { block = 812; continue; }
              r12 = 0;
            case 812:
              handler = 1250;
              r8 = r1[0];
              r11 = r8[2];
              if (r11) { block = 825; continue; }
              r11 = 0;
            case 825:
              handler = 1250;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              r8[3] = r11;
              r8 = r8[3];
              if (!(r8 > r9)) { block = 883; continue; }
              r8 = r1[0];
              r12 = r8[0];
              r11 = r12.set;
              r9 = H.globalValue("String");
              r8 = r8[3];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = "current_ota_id";
              r8 = Reflect.apply(r11, r12, [r8, r9]);
            case 883:
              handler = 1250;
              r8 = r1[0];
              r11 = r1[1];
              r9 = r11.p;
              r9 = r9[10];
              r13 = r11[1];
              r11 = r8[0];
              r8 = r11.toString;
              r12 = Reflect.apply(r8, r11, []);
              r7 = H.globalValue("HermesInternal");
              r11 = r7.concat;
              r8 = "/api/sdk/check-ota-update?";
              r7 = "";
              r8 = Reflect.apply(r11, r7, [r13, r8, r12]);
              r7 = {headers: null};
              r11 = {accept: "application/json"};
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 997:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1016:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1025:
              handler = 1250;
              r5 = 1;
              if (r3 === r5) { block = 1241; continue; }
              if (r3 === r4) { block = 1222; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(null);
              r1[0] = r10;
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r10[2] = r8;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r10[6] = r8;
              r10[7] = r8;
              r10[8] = r8;
              r10[9] = r8;
              r9 = globalThis;
              r12 = H.globalValue("URLSearchParams");
              r9 = {};
              r16 = r7[4];
              r17 = r9;
              r11 = H.spread(r17, r16);
              r11 = r7[2];
              H.own(r9, "native_build_number", r11);
              r7 = r7.p;
              r13 = r7[0];
              r11 = r7[1];
              r11 = r11[8];
              r11 = Reflect.apply(r13, r8, [r11]);
              r11 = r11.RUNTIME_VERSION;
              H.own(r9, "runtime_version", r11);
              r11 = void 0;
              r18 = r11;
              r17 = r9;
              r9 = Reflect.construct(r12, [r17]);
              r9 = H.isObject(r9) ? r9 : r11;
              r10[0] = r9;
              r7 = r7[48];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1222:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1241:
              handler = 1250;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1250:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1261:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1296; continue; }
              if (r3 === r4) { block = 1284; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1284:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1296:
              handler = -1;
              throw r0;
            case 1298:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38178
  function make38178(env) {
    return H.capture(function fn38178(arg1) {
      const get_downloadUrl = arg1.downloadUrl;
      const value = env[0];
      return get_downloadUrl === value;
    }, env);
  }

  // F38179
  function make38179(env) {
    return H.capture(function fn38179(arg1) {
      const get_downloadUrl = arg1.downloadUrl;
      const value = env[0];
      const get_downloadUrl2 = value.downloadUrl;
      return get_downloadUrl === get_downloadUrl2;
    }, env);
  }

  return make1092(void 0);
};
