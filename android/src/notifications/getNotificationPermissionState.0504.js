// Metro 504 · getNotificationPermissionState
module.exports = function(H) {
  // F505
  function make505(env) {
    return H.capture(function module504(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_getNotificationPermissionState = make5663(scope);
      scope[5] = fn_getNotificationPermissionState;
      scope[6] = make5664(scope);
      scope[8] = make5666(scope);
      scope[9] = make5669(scope);
      scope[13] = make5679(scope);
      scope[14] = make5681(scope);
      scope[15] = make5682(scope);
      scope[16] = make5684(scope);
      scope[17] = make5686(scope);
      scope[18] = make5689(scope);
      scope[19] = make5690(scope);
      scope[20] = make5695(scope);
      scope[21] = make5697(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEBUG_TASK_SESSION = void 0;
      exports.ENTRY_TARGET = void 0;
      exports.addNativeMonitorSession = make5685(scope);
      exports.buildEntryStatePayload = make5688(void 0);
      exports.canScheduleDebugTaskNotification = make5672(scope);
      exports.canUseEntryLinks = make5691(scope);
      exports.clearTaskNotifications = make5671(scope);
      exports.getNativePushToken = make5668(scope);
      exports.getNativeTaskMonitorConfigs = make5680(scope);
      exports.getNotificationPermissionState = fn_getNotificationPermissionState;
      exports.nativeTaskScopeOf = make5677(scope);
      exports.notifyFeedbackReply = make5670(scope);
      exports.pushEntryState = make5693(scope);
      exports.refreshEntryShortcuts = make5692(scope);
      exports.requestNativePushTokenRegistration = make5667(scope);
      exports.requestNotificationPermission = make5665(scope);
      exports.resetNativeTaskMonitorConfigsForTest = make5687(scope);
      exports.resetPermissionRequestedForTest = make5674(scope);
      exports.scheduleDebugTaskNotification = make5673(scope);
      exports.setNativeActiveSession = make5676(scope);
      exports.setNativeAppForeground = make5675(scope);
      exports.setNativeTaskScopes = make5678(scope);
      exports.syncNativeTaskMonitor = make5683(scope);
      exports.takePendingEntryTarget = make5694(scope);
      exports.takePendingProcessText = make5696(scope);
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
      scope[4] = make5698(scope);
      scope[7] = false;
      exports.DEBUG_TASK_SESSION = "debug-sample";
      scope[10] = "debug-sample";
      const value6 = [];
      scope[11] = value6;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[12] = value8;
      const value9 = {recent: "recent", inbox: "inbox", diagnostics: "diagnostics", processText: "process-text"};
      exports.ENTRY_TARGET = value9;
      return void 0;
    }, env);
  }

  // F5663 · getNotificationPermissionState
  function make5663(env) {
    return H.capture(function getNotificationPermissionState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F5664 · _getNotificationPermissionState
  function make5664(env) {
    return H.capture(function _getNotificationPermissionState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20168(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F5665 · requestNotificationPermission
  function make5665(env) {
    return H.capture(function requestNotificationPermission() {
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

  // F5666 · _requestNotificationPermission
  function make5666(env) {
    return H.capture(function _requestNotificationPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20169(r4);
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

  // F5667 · requestNativePushTokenRegistration
  function make5667(env) {
    return H.capture(function requestNativePushTokenRegistration() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = void 0;
      }
      if (!(r3 == r0)) {
        r2 = r3.requestPushTokenRegistration;
        if (!(r2 == r0)) {
          r2 = Reflect.apply(r2, r3, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5668 · getNativePushToken
  function make5668(env) {
    return H.capture(function getNativePushToken() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F5669 · _getNativePushToken
  function make5669(env) {
    return H.capture(function _getNativePushToken() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20170(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F5670 · notifyFeedbackReply
  function make5670(env) {
    return H.capture(function notifyFeedbackReply(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r5 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = void 0;
      }
      if (!(r5 == r0)) {
        r4 = r5.notifyFeedbackReply;
        if (!(r4 == r0)) {
          r3 = arg1;
          r2 = arg2;
          r2 = Reflect.apply(r4, r5, [r3, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5671 · clearTaskNotifications
  function make5671(env) {
    return H.capture(function clearTaskNotifications(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r4 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = void 0;
      }
      if (!(r4 == r0)) {
        r3 = r4.clearTaskNotifications;
        if (!(r3 == r0)) {
          r2 = arg2;
          if (!(r2)) {
            r2 = "";
          }
          r2 = Reflect.apply(r3, r4, [r5, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5672 · canScheduleDebugTaskNotification
  function make5672(env) {
    return H.capture(function canScheduleDebugTaskNotification() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = void 0;
      }
      r0 = r3 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r3.notifyTaskEventAfter;
      }
      r0 = typeof r2 === "function";
      return r0;
    }, env);
  }

  // F5673 · scheduleDebugTaskNotification
  function make5673(env) {
    return H.capture(function scheduleDebugTaskNotification(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = "completed";
      }
      r1 = env;
      r3 = r1[4];
      if (!(typeof r3 === "function")) {
        r12 = "Trying to call a non-function";
        r3 = H.invalid(r12);
      }
      r3 = r1[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHKeepAlive;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = void 0;
      }
      r0 = r5 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r5.notifyTaskEventAfter;
      }
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r11 = arg1;
      r3 = r5.notifyTaskEventAfter;
      r10 = r1[10];
      r1 = "";
      r13 = r5;
      r12 = r6;
      r9 = r1;
      r8 = r1;
      r7 = r1;
      r1 = Reflect.apply(r3, r13, [r12, r11, r10, r9, r8, r7]);
      r0 = true;
      return r0;
    }, env);
  }

  // F5674 · resetPermissionRequestedForTest
  function make5674(env) {
    return H.capture(function resetPermissionRequestedForTest() {
      env[7] = false;
      return void 0;
    }, env);
  }

  // F5675 · setNativeAppForeground
  function make5675(env) {
    return H.capture(function setNativeAppForeground(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r4 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = void 0;
      }
      if (!(r4 == r0)) {
        r3 = r4.setAppForeground;
        if (!(r3 == r0)) {
          r2 = arg1;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5676 · setNativeActiveSession
  function make5676(env) {
    return H.capture(function setNativeActiveSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r2 = r2[3];
      r2 = r2.NativeModules;
      r5 = r2.DSHKeepAlive;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = void 0;
      }
      if (!(r5 == r0)) {
        r4 = r5.setActiveSession;
        if (!(r4 == r0)) {
          r3 = arg1;
          if (!(r3)) {
            r3 = "";
          }
          r2 = arg2;
          if (!(r2)) {
            r2 = "";
          }
          r2 = Reflect.apply(r4, r5, [r3, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5677 · nativeTaskScopeOf
  function make5677(env) {
    return H.capture(function nativeTaskScopeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r4;
      r5 = r3[12];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r4]);
      if (!(r1)) {
        r5 = r3[11];
        r3 = r5.filter;
        r2 = make20171(r2);
        r3 = Reflect.apply(r3, r5, [r2]);
        r5 = r3.length;
        r0 = 1;
        r2 = r4;
        if (!(!(r5 === r0))) {
          r3 = r3[0];
          r3 = r3.scopeId;
          if (!(r3)) {
            r3 = r4;
          }
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F5678 · setNativeTaskScopes
  function make5678(env) {
    return H.capture(function setNativeTaskScopes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r5 = arg1;
      r4 = r5.size;
      r3 = r2[12];
      r3 = r3.size;
      r4 = r4 !== r3;
      if (!(r4)) {
        r7 = [];
        r10 = 0;
        r12 = r7;
        r11 = r5;
        r0 = H.append(r12, r11, r10);
        r6 = r7.some;
        r3 = make20172(r2);
        r4 = Reflect.apply(r6, r7, [r3]);
      }
      r3 = globalThis;
      r6 = H.globalValue("Map");
      r7 = void 0;
      r13 = r7;
      r12 = r5;
      r6 = Reflect.construct(r6, [r12]);
      r6 = H.isObject(r6) ? r6 : r7;
      r2[12] = r6;
      if (r4) {
        r4 = r2[11];
        r4 = r4.length;
        r0 = 0;
        if (!(!(r4 > r0))) {
          r4 = r5.values;
          r11 = Reflect.apply(r4, r5, []);
          r6 = [];
          r12 = r6;
          r10 = 0;
          r0 = H.append(r12, r11, r10);
          r5 = r6.every;
          r4 = make20173(r2);
          r4 = Reflect.apply(r5, r6, [r4]);
          if (r4) {
            r5 = H.globalValue("Promise");
            r4 = r5.all;
            r8 = r2[0];
            r6 = r2[1];
            r3 = r6[4];
            r1 = void 0;
            r9 = Reflect.apply(r8, r1, [r3]);
            r7 = r6[3];
            r3 = r6.paths;
            r7 = Reflect.apply(r9, r1, [r7, r3]);
            r3 = [];
            r3[0] = r7;
            r7 = r6[4];
            r8 = Reflect.apply(r8, r1, [r7]);
            r7 = r6[5];
            r6 = r6.paths;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            r3[1] = r6;
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.then;
            r2 = make20174(r2);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.catch;
            r2 = make20175(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5679 · syncOutboxTargets
  function make5679(env) {
    return H.capture(function syncOutboxTargets() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const value5 = value2[3];
      const get_paths = value2.paths;
      const value6 = value4(value5, get_paths);
      const value7 = [];
      value7[0] = value6;
      const value8 = value2[4];
      const value9 = value(value8);
      const value10 = value2[5];
      const get_paths2 = value2.paths;
      const value11 = value9(value10, get_paths2);
      value7[1] = value11;
      const value12 = Reflect.apply(get_all, global_Promise, [value7]);
      const get_then = value12.then;
      const value13 = make20174(env);
      const value14 = Reflect.apply(get_then, value12, [value13]);
      const get_catch = value14.catch;
      const value15 = make20175(void 0);
      Reflect.apply(get_catch, value14, [value15]);
      return void 0;
    }, env);
  }

  // F5680 · getNativeTaskMonitorConfigs
  function make5680(env) {
    return H.capture(function getNativeTaskMonitorConfigs() {
      return env[11];
    }, env);
  }

  // F5681 · pushNativeMonitorConfigs
  function make5681(env) {
    return H.capture(function pushNativeMonitorConfigs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F5682 · _pushNativeMonitorConfigs
  function make5682(env) {
    return H.capture(function _pushNativeMonitorConfigs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20176(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F5683 · syncNativeTaskMonitor
  function make5683(env) {
    return H.capture(function syncNativeTaskMonitor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F5684 · _syncNativeTaskMonitor
  function make5684(env) {
    return H.capture(function _syncNativeTaskMonitor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20177(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F5685 · addNativeMonitorSession
  function make5685(env) {
    return H.capture(function addNativeMonitorSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F5686 · _addNativeMonitorSession
  function make5686(env) {
    return H.capture(function _addNativeMonitorSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20178(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F5687 · resetNativeTaskMonitorConfigsForTest
  function make5687(env) {
    return H.capture(function resetNativeTaskMonitorConfigsForTest() {
      const value = [];
      env[11] = value;
      const value2 = env[12];
      const get_clear = value2.clear;
      Reflect.apply(get_clear, value2, []);
      return void 0;
    }, env);
  }

  // F5688 · buildEntryStatePayload
  function make5688(env) {
    return H.capture(function buildEntryStatePayload(arg1) {
      const value = {shortcutRecent: null, shortcutInbox: null};
      const get_text = arg1.text;
      const value2 = Reflect.apply(get_text, arg1, ["entry.shortcut.recent"]);
      value.shortcutRecent = value2;
      const get_text2 = arg1.text;
      const value3 = Reflect.apply(get_text2, arg1, ["entry.shortcut.inbox"]);
      value.shortcutInbox = value3;
      return value;
    }, env);
  }

  // F5689 · entryLinksNative
  function make5689(env) {
    return H.capture(function entryLinksNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHEntryLinks;
    }, env);
  }

  // F5690 · entryNative
  function make5690(env) {
    return H.capture(function entryNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DshEntry;
    }, env);
  }

  // F5691 · canUseEntryLinks
  function make5691(env) {
    return H.capture(function canUseEntryLinks() {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[3];
            r2 = r1.NativeModules;
            r2 = r2.DSHEntryLinks;
            if (!r2) { block = 35; continue; }
            r2 = r2.takePendingTarget;
            if (typeof r2 === "function") { block = 70; continue; }
          case 35:
            r1 = r1.NativeModules;
            r2 = r1.DshEntry;
            r0 = null;
            r0 = r2 == r0;
            r1 = void 0;
            if (r0) { block = 63; continue; }
            r1 = r2.getPendingEntry;
          case 63:
            r0 = typeof r1 === "function";
            return r0;
          case 70:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F5692 · refreshEntryShortcuts
  function make5692(env) {
    return H.capture(function refreshEntryShortcuts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 37;
              r0 = env;
              r1 = r0[19];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              r2 = null;
              if (r1 == r2) { block = 35; continue; }
              r0 = r1.refreshShortcuts;
              if (r0 == r2) { block = 35; continue; }
              r0 = Reflect.apply(r0, r1, []);
            case 35:
              handler = 37;
              block = 39; continue;
            case 37:
              handler = -1;
              r0 = caught;
            case 39:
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

  // F5693 · pushEntryState
  function make5693(env) {
    return H.capture(function pushEntryState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[18];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              if (!r3) { block = 94; continue; }
              r1 = r3.setEntryState;
              if (!(typeof r1 === "function")) { block = 94; continue; }
              handler = 90;
              r6 = arg1;
              r2 = r3.setEntryState;
              r1 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r1 = {shortcutRecent: null, shortcutInbox: null};
              r7 = r6.shortcutRecent;
              r1.shortcutRecent = r7;
              r6 = r6.shortcutInbox;
              r1.shortcutInbox = r6;
              r1 = Reflect.apply(r4, r5, [r1]);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 92; continue;
            case 90:
              handler = -1;
              r1 = caught;
            case 92:
              handler = -1;
              return r0;
            case 94:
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

  // F5694 · takePendingEntryTarget
  function make5694(env) {
    return H.capture(function takePendingEntryTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F5695 · _takePendingEntryTarget
  function make5695(env) {
    return H.capture(function _takePendingEntryTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20179(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F5696 · takePendingProcessText
  function make5696(env) {
    return H.capture(function takePendingProcessText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F5697 · _takePendingProcessText
  function make5697(env) {
    return H.capture(function _takePendingProcessText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20180(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F5698 · native
  function make5698(env) {
    return H.capture(function native() {
      var r0, r1;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r1 = r1.DSHKeepAlive;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F20168
  function make20168(env) {
    return H.capture(function fn20168() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make30768(scope));
    }, env);
  }

  // F20169
  function make20169(env) {
    return H.capture(function fn20169() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make30769(scope));
    }, env);
  }

  // F20170
  function make20170(env) {
    return H.capture(function fn20170() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make30770(scope));
    }, env);
  }

  // F20171
  function make20171(env) {
    return H.capture(function fn20171(arg1) {
      const get_instanceId = arg1.instanceId;
      const value = env[0];
      return get_instanceId === value;
    }, env);
  }

  // F20172
  function make20172(env) {
    return H.capture(function fn20172(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r5 = r3[12];
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r6]);
      r0 = r3 !== r4;
      return r0;
    }, env);
  }

  // F20173
  function make20173(env) {
    return H.capture(function fn20173(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[11];
      const get_some = value.some;
      const value2 = make30771(scope);
      return Reflect.apply(get_some, value, [value2]);
    }, env);
  }

  // F20174
  function make20174(env) {
    return H.capture(function fn20174(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r7 = arg1;
      r4 = H.begin(r7);
      r3 = r7;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r3;
      }
      r3 = H.scope(env);
      r3[0] = r6;
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r8 = r4;
        r2 = r8 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r7;
          r0 = r2;
        }
      }
      r3[1] = r5;
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r6.canNativeOutbox;
      r4 = Reflect.apply(r4, r6, []);
      if (!(r4)) {
        return r1;
      }
      r4 = r5.loadOutbox;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r5.then;
      r3 = make30772(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F20175
  function make20175(env) {
    return H.capture(function fn20175() {
      return void 0;
    }, env);
  }

  // F20176
  function make20176(env) {
    return H.capture(function fn20176() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make30773(scope));
    }, env);
  }

  // F20177
  function make20177(env) {
    return H.capture(function fn20177(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make30774(scope));
    }, env);
  }

  // F20178
  function make20178(env) {
    return H.capture(function fn20178(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make30775(scope));
    }, env);
  }

  // F20179
  function make20179(env) {
    return H.capture(function fn20179() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make30776(scope));
    }, env);
  }

  // F20180
  function make20180(env) {
    return H.capture(function fn20180() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make30777(scope));
    }, env);
  }

  // F30768 · ?anon_0_
  function make30768(env) {
    return H.capture(function fn30768() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 378; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = 33;
              r9 = "granted";
              r8 = "denied";
              if (r6 === r7) { block = 344; continue; }
            case 58:
              handler = 316;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 172; continue; }
              if (r5 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r13 = r8;
              if (!r0) { block = 94; continue; }
              r13 = r9;
            case 94:
              handler = 316;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 117:
              handler = 316;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 316;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 149:
              handler = 316;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 172:
              handler = 316;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 288; continue; }
              r6 = r11[3];
              r13 = r6.Platform;
              r13 = r13.Version;
              if (r13 < r10) { block = 269; continue; }
              r1[2] = r5;
              r13 = r6.PermissionsAndroid;
              r13 = r13.PERMISSIONS;
              r14 = r13.POST_NOTIFICATIONS;
              r13 = r6.PermissionsAndroid;
              r6 = r13.check;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 269:
              handler = 316;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: "granted", done: true};
              return r6;
            case 288:
              handler = 316;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 307:
              handler = 316;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 316:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 335; continue; }
              r1[1] = r5;
              block = 58; continue;
            case 335:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 344:
              handler = -1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 364; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 364:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 376:
              handler = -1;
              throw r0;
            case 378:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F30769 · ?anon_0_
  function make30769(env) {
    return H.capture(function fn30769() {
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
              if (r0 === r4) { block = 854; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r5 = 1;
              r11 = 33;
              r10 = "granted";
              r9 = 4;
              r8 = true;
              if (r6 === r7) { block = 820; continue; }
            case 61:
              handler = 792;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 699; continue; }
              if (r5 === r6) { block = 477; continue; }
              if (r4 === r6) { block = 454; continue; }
              if (r7 === r6) { block = 333; continue; }
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 301; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15[1] = r0;
              r15 = r15[1];
              r6 = r6[3];
              r6 = r6.PermissionsAndroid;
              r6 = r6.RESULTS;
              r6 = r6.GRANTED;
              if (r15 === r6) { block = 232; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15 = r15[1];
              r6 = r6[3];
              r6 = r6.PermissionsAndroid;
              r6 = r6.RESULTS;
              r6 = r6.DENIED;
              if (r15 === r6) { block = 232; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15 = r15[1];
              r6 = r6[3];
              r6 = r6.PermissionsAndroid;
              r6 = r6.RESULTS;
              r6 = r6.NEVER_ASK_AGAIN;
              if (!(r15 === r6)) { block = 240; continue; }
            case 232:
              handler = 792;
              r6 = r1[1];
              r6[7] = r8;
            case 240:
              handler = 792;
              r15 = r1[0];
              r6 = r1[1];
              r15 = r15[1];
              r6 = r6[3];
              r6 = r6.PermissionsAndroid;
              r6 = r6.RESULTS;
              r6 = r6.GRANTED;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = r15 === r6;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 301:
              handler = 792;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 324:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 333:
              handler = 792;
              if (r3 === r5) { block = 445; continue; }
              if (r3 === r4) { block = 422; continue; }
              if (r0) { block = 403; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r15 = r15[3];
              r16 = r15.PermissionsAndroid;
              r15 = r16.request;
              r6 = r6[0];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 403:
              handler = 792;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 422:
              handler = 792;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 445:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 454:
              handler = 792;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 477:
              handler = 792;
              if (r3 === r5) { block = 690; continue; }
              if (r3 === r4) { block = 671; continue; }
              if (r0 === r10) { block = 656; continue; }
              r6 = r1[1];
              r15 = r6[7];
              if (r15) { block = 637; continue; }
              r6 = r6[3];
              r6 = r6.Platform;
              r6 = r6.Version;
              if (r6 < r11) { block = 622; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r1[2] = r5;
              r16 = r15[3];
              r16 = r16.PermissionsAndroid;
              r16 = r16.PERMISSIONS;
              r16 = r16.POST_NOTIFICATIONS;
              r6[0] = r16;
              r15 = r15[3];
              r16 = r15.PermissionsAndroid;
              r15 = r16.check;
              r6 = r6[0];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 622:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 637:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 656:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 671:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 690:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 699:
              handler = 792;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 764; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6 = r13[5];
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 764:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 783:
              handler = 792;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 792:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 811; continue; }
              r1[3] = r4;
              block = 61; continue;
            case 811:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 820:
              handler = -1;
              if (r3 === r5) { block = 852; continue; }
              if (r3 === r4) { block = 840; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 840:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 852:
              handler = -1;
              throw r0;
            case 854:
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

  // F30770 · ?anon_0_
  function make30770(env) {
    return H.capture(function fn30770() {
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
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = null;
              r8 = "";
              if (r6 === r7) { block = 379; continue; }
            case 55:
              handler = 351;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 212; continue; }
              if (r5 === r6) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 161; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r14 = r6[0];
              r13 = r8;
              if (!(typeof r14 === "string")) { block = 121; continue; }
              r14 = r6[0];
              r6 = r14.trim;
              r13 = Reflect.apply(r6, r14, []);
            case 121:
              handler = 351;
              r6 = r1[0];
              r6[1] = r13;
              r13 = r6[1];
              if (r13) { block = 138; continue; }
              r13 = null;
            case 138:
              handler = 351;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 161:
              handler = 351;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 184:
              handler = 351;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 193:
              handler = 351;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 212:
              handler = 351;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r11;
              r6[1] = r11;
              r6 = r10[4];
              r13 = Reflect.apply(r6, r11, []);
              r14 = r13 == r9;
              r6 = void 0;
              if (r14) { block = 264; continue; }
              r6 = r13.getPushToken;
            case 264:
              handler = 351;
              if (r6) { block = 282; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 282:
              handler = 351;
              r1[2] = r5;
              r6 = r13.getPushToken;
              r13 = Reflect.apply(r6, r13, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 323:
              handler = 351;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 342:
              handler = 351;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 351:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 370; continue; }
              r1[1] = r5;
              block = 55; continue;
            case 370:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 379:
              handler = -1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 411:
              handler = -1;
              throw r0;
            case 413:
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

  // F30771
  function make30771(env) {
    return H.capture(function fn30771(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.scopeId;
      if (!(r2)) {
        r2 = r1.deviceId;
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F30772
  function make30772(env) {
    return H.capture(function fn30772() {
      const value = env[0];
      const get_syncNativeOutbox = value.syncNativeOutbox;
      const value2 = env[1];
      const get_listOutbox = value2.listOutbox;
      const value3 = Reflect.apply(get_listOutbox, value2, []);
      const get_p = env.p;
      const value4 = get_p[11];
      return Reflect.apply(get_syncNativeOutbox, value, [value3, value4]);
    }, env);
  }

  // F30773 · ?anon_0_
  function make30773(env) {
    return H.capture(function fn30773() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 365; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 328; continue; }
              handler = 317;
              r2 = r4;
              r1[0] = r4;
              r5 = r1[1];
              r11 = 0;
              if (r11 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 317;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 317;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 317;
              r5 = 1;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r9 = env.p;
              r7 = r9[4];
              r8 = void 0;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 166; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 166:
              handler = 317;
              r10 = r9[11];
              r10 = r10.length;
              if (r10 === r11) { block = 252; continue; }
              r10 = r7.startTaskMonitor;
              r11 = null;
              r11 = r10 == r11;
              r8 = void 0;
              if (r11) { block = 225; continue; }
              r11 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r9 = r9[11];
              r9 = Reflect.apply(r11, r12, [r9]);
              r8 = Reflect.apply(r10, r7, [r9]);
            case 225:
              handler = 317;
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 252:
              handler = 317;
              r5 = r7.stopTaskMonitor;
              r8 = null;
              if (r5 == r8) { block = 270; continue; }
              r5 = Reflect.apply(r5, r7, []);
            case 270:
              handler = 317;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 289:
              handler = 317;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 317;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 317:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 328:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 351; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 351:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 363:
              handler = -1;
              throw r0;
            case 365:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F30774 · ?anon_0_
  function make30774(env) {
    return H.capture(function fn30774(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 290; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 253; continue; }
              handler = 242;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r9 = 0;
              if (r9 === r5) { block = 128; continue; }
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r5 = r1[1];
              r7 = r5[13];
              r5 = void 0;
              r5 = Reflect.apply(r7, r5, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 100:
              handler = 242;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 242;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 128:
              handler = 242;
              r5 = 1;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = r1[0];
              r7[11] = r8;
              r8 = r8.length;
              if (!(r8 === r9)) { block = 177; continue; }
              r9 = r7[12];
              r8 = r9.clear;
              r8 = Reflect.apply(r8, r9, []);
            case 177:
              handler = 242;
              r8 = r7[14];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 214:
              handler = 242;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 233:
              handler = 242;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 242:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 253:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 276; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 276:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 288:
              handler = -1;
              throw r0;
            case 290:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F30775 · ?anon_0_
  function make30775(env) {
    return H.capture(function fn30775(arg1) {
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
              if (r0 === r4) { block = 461; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 424; continue; }
              handler = 413;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 128; continue; }
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r5 = r1[1];
              r7 = r5[13];
              r5 = void 0;
              r5 = Reflect.apply(r7, r5, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 100:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 128:
              handler = 413;
              r5 = 1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(null);
              r13 = r1[0];
              r10[0] = r13;
              r11 = r7[11];
              r9 = r11.find;
              r8 = make36024(r10);
              r9 = Reflect.apply(r9, r11, [r8]);
              r8 = null;
              r12 = r9 == r8;
              r8 = void 0;
              r11 = void 0;
              if (r12) { block = 204; continue; }
              r11 = r9.scopeId;
            case 204:
              handler = 413;
              if (r11) { block = 213; continue; }
              r11 = r13.scopeId;
            case 213:
              handler = 413;
              if (r11) { block = 221; continue; }
              r11 = r13.deviceId;
            case 221:
              handler = 413;
              if (r11) { block = 228; continue; }
              r11 = "";
            case 228:
              handler = 413;
              r14 = r13.scopeId;
              if (r14) { block = 242; continue; }
              r14 = r13.deviceId;
            case 242:
              handler = 413;
              if (r14) { block = 249; continue; }
              r14 = "";
            case 249:
              handler = 413;
              if (!r14) { block = 270; continue; }
              if (!r11) { block = 270; continue; }
              r12 = r7[12];
              r9 = r12.set;
              r9 = Reflect.apply(r9, r12, [r14, r11]);
            case 270:
              handler = 413;
              r14 = r7[11];
              r12 = r14.filter;
              r9 = make36025(r10);
              r9 = Reflect.apply(r12, r14, [r9]);
              r7[11] = r9;
              r12 = r13;
              if (!r11) { block = 324; continue; }
              r9 = {};
              r16 = r9;
              r15 = r13;
              r13 = H.spread(r16, r15);
              H.own(r9, "scopeId", r11);
              r10[0] = r9;
              r12 = r9;
            case 324:
              handler = 413;
              r11 = r7[11];
              r10 = r11.push;
              r9 = {};
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r9 = Reflect.apply(r10, r11, [r9]);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 385:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 404:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 413:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 424:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 447; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 447:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 459:
              handler = -1;
              throw r0;
            case 461:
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

  // F30776 · ?anon_0_
  function make30776(env) {
    return H.capture(function fn30776() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 930; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = 4;
              r11 = env.p;
              r10 = null;
              r9 = "";
              r8 = globalThis;
              if (r6 === r7) { block = 896; continue; }
            case 60:
              handler = 855;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r14 === r6) { block = 636; continue; }
              if (r5 === r6) { block = 617; continue; }
              if (r4 === r6) { block = 598; continue; }
              if (r7 === r6) { block = 443; continue; }
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 411; continue; }
              r6 = r1[0];
              r6[2] = r0;
              r15 = r6[2];
              if (r15) { block = 147; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 147:
              handler = 855;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r15 = r6[2];
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[3] = r15;
              r15 = r6[3];
              r16 = r15 == r10;
              r6 = void 0;
              if (r16) { block = 190; continue; }
              r6 = r15.to;
            case 190:
              handler = 855;
              r15 = r9;
              if (!(typeof r6 === "string")) { block = 215; continue; }
              r6 = r1[0];
              r6 = r6[3];
              r15 = r6.to;
            case 215:
              handler = 855;
              r6 = r1[0];
              r6[4] = r15;
              r15 = r6[4];
              if (r15) { block = 249; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 249:
              handler = 855;
              r15 = {to: null, deviceId: null, sessionId: null, title: null};
              r16 = r6[4];
              r15.to = r16;
              r6 = r6[3];
              r6 = r6.device;
              r16 = r9;
              if (!(typeof r6 === "string")) { block = 302; continue; }
              r6 = r1[0];
              r6 = r6[3];
              r16 = r6.device;
            case 302:
              handler = 855;
              r6 = r1[0];
              r15.deviceId = r16;
              r6 = r6[3];
              r6 = r6.session;
              r16 = r9;
              if (!(typeof r6 === "string")) { block = 343; continue; }
              r6 = r1[0];
              r6 = r6[3];
              r16 = r6.session;
            case 343:
              handler = 855;
              r6 = r1[0];
              r15.sessionId = r16;
              r6 = r6[3];
              r16 = r6.title;
              r6 = r9;
              if (!(typeof r16 === "string")) { block = 384; continue; }
              r16 = r1[0];
              r16 = r16[3];
              r6 = r16.title;
            case 384:
              handler = 855;
              r15.title = r6;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 411:
              handler = 855;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 434:
              handler = 855;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 443:
              handler = 855;
              if (r3 === r5) { block = 589; continue; }
              if (r3 === r4) { block = 566; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r16 = r15[0];
              r6 = r9;
              if (!r16) { block = 505; continue; }
              r15 = r15[0];
              r15 = r15.target;
              r6 = r9;
              if (!(typeof r15 === "string")) { block = 505; continue; }
              r15 = r1[0];
              r15 = r15[0];
              r6 = r15.target;
            case 505:
              handler = 855;
              r16 = r1[0];
              r16[1] = r6;
              r6 = r16[1];
              r15 = null;
              if (!r6) { block = 543; continue; }
              r6 = {to: null, deviceId: "", sessionId: "", title: ""};
              r16 = r16[1];
              r6.to = r16;
              r15 = r6;
            case 543:
              handler = 855;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 566:
              handler = 855;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 589:
              handler = 855;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 598:
              handler = 855;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 617:
              handler = 855;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 636:
              handler = 855;
              if (r3 === r5) { block = 846; continue; }
              if (r3 === r4) { block = 827; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r13;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r6 = r11[18];
              r15 = Reflect.apply(r6, r13, []);
              if (!r15) { block = 746; continue; }
              r6 = r15.takePendingTarget;
              if (!(typeof r6 === "function")) { block = 746; continue; }
              r1[2] = r5;
              r6 = r15.takePendingTarget;
              r15 = Reflect.apply(r6, r15, []);
              r1[1] = r12;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 746:
              handler = 855;
              r6 = r11[19];
              r15 = Reflect.apply(r6, r13, []);
              if (!r15) { block = 812; continue; }
              r6 = r15.getPendingEntry;
              if (!(typeof r6 === "function")) { block = 812; continue; }
              r1[2] = r4;
              r6 = r15.getPendingEntry;
              r15 = Reflect.apply(r6, r15, []);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 812:
              handler = 855;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 827:
              handler = 855;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 846:
              handler = 855;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 855:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 887; continue; }
              if (r5 === r15) { block = 878; continue; }
              r1[1] = r4;
              block = 60; continue;
            case 878:
              handler = -1;
              r1[1] = r5;
              block = 60; continue;
            case 887:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 896:
              handler = -1;
              if (r3 === r5) { block = 928; continue; }
              if (r3 === r4) { block = 916; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 916:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 928:
              handler = -1;
              throw r0;
            case 930:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F30777 · ?anon_0_
  function make30777(env) {
    return H.capture(function fn30777() {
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
              if (r0 === r4) { block = 385; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = "";
              if (r6 === r7) { block = 351; continue; }
            case 53:
              handler = 323;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 185; continue; }
              if (r5 === r6) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 130; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              r12 = r8;
              if (!(typeof r13 === "string")) { block = 107; continue; }
              r12 = r6[0];
            case 107:
              handler = 323;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 130:
              handler = 323;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 153:
              handler = 323;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 162:
              handler = 323;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 185:
              handler = 323;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6 = r9[18];
              r12 = Reflect.apply(r6, r10, []);
              if (!r12) { block = 276; continue; }
              r6 = r12.takePendingProcessText;
              if (!(typeof r6 === "function")) { block = 276; continue; }
              r1[2] = r5;
              r6 = r12.takePendingProcessText;
              r12 = Reflect.apply(r6, r12, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 276:
              handler = 323;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 295:
              handler = 323;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 314:
              handler = 323;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 323:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 342; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 342:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 351:
              handler = -1;
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 371; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 371:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 383:
              handler = -1;
              throw r0;
            case 385:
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

  // F36024
  function make36024(env) {
    return H.capture(function fn36024(arg1) {
      const get_instanceId = arg1.instanceId;
      const value = env[0];
      const get_instanceId2 = value.instanceId;
      return get_instanceId === get_instanceId2;
    }, env);
  }

  // F36025
  function make36025(env) {
    return H.capture(function fn36025(arg1) {
      const get_instanceId = arg1.instanceId;
      const value = env[0];
      const get_instanceId2 = value.instanceId;
      return get_instanceId !== get_instanceId2;
    }, env);
  }

  return make505(void 0);
};
