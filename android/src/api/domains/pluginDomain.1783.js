// Metro 1783 · pluginDomain
module.exports = function(H) {
  // F1784
  function make1784(env) {
    return H.capture(function module1783(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make12308(scope);
      scope[5] = make12309(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pluginDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {plugins: null, commands: null, pluginUpdateStatus: null, pluginUpdateCheck: null, pluginUpdateApply: null, pluginUpdateDefer: null, pluginSelf: null, pluginSelfAuto: null, narration: null, setNarration: null, relayConfig: null, relayConfigSave: null, relaySetEnabled: null, relayRegeneratePairing: null, relayRevokeAll: null, relayReconnect: null, relayRestartSidecar: null, relayCheckPort: null, relayProbe: null, pluginMarket: null, pluginMarketRegistries: null, pluginMarketInspect: null, pluginMarketInstall: null, pluginMarketVersions: null, pluginMarketUpdate: null, pluginMarketDetail: null, pluginMarketRemove: null, pluginMarketProgress: null, pluginMarketCancel: null, pluginMarketEnabled: null, pluginCatalog: null, hostWeb: null, relayDiagnostics: null};
      value5.plugins = make12310(scope);
      value5.commands = make12311(scope);
      value5.pluginUpdateStatus = make12312(scope);
      value5.pluginUpdateCheck = make12313(scope);
      value5.pluginUpdateApply = make12314(scope);
      value5.pluginUpdateDefer = make12315(scope);
      value5.pluginSelf = make12316(scope);
      value5.pluginSelfAuto = make12317(scope);
      value5.narration = make12318(scope);
      value5.setNarration = make12319(scope);
      value5.relayConfig = make12320(scope);
      value5.relayConfigSave = make12321(scope);
      value5.relaySetEnabled = make12322(scope);
      value5.relayRegeneratePairing = make12323(scope);
      value5.relayRevokeAll = make12324(scope);
      value5.relayReconnect = make12325(scope);
      value5.relayRestartSidecar = make12326(scope);
      value5.relayCheckPort = make12327(scope);
      value5.relayProbe = make12328(scope);
      value5.pluginMarket = make12329(scope);
      value5.pluginMarketRegistries = make12330(scope);
      value5.pluginMarketInspect = make12331(scope);
      value5.pluginMarketInstall = make12332(scope);
      value5.pluginMarketVersions = make12333(scope);
      value5.pluginMarketUpdate = make12334(scope);
      value5.pluginMarketDetail = make12335(scope);
      value5.pluginMarketRemove = make12336(scope);
      value5.pluginMarketProgress = make12337(scope);
      value5.pluginMarketCancel = make12338(scope);
      value5.pluginMarketEnabled = make12339(scope);
      value5.pluginCatalog = make12340(scope);
      value5.hostWeb = make12341(scope);
      value5.relayDiagnostics = make12342(scope);
      exports.pluginDomain = value5;
      scope[3] = make12343(void 0);
      return void 0;
    }, env);
  }

  // F12308 · normalizePluginUpdateStatus
  function make12308(env) {
    return H.capture(function normalizePluginUpdateStatus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r3 = r4.lastApply;
            r11 = null;
            if (!r3) { block = 49; continue; }
            r3 = r4.lastApply;
            r11 = null;
            if (!(typeof r3 === "object")) { block = 49; continue; }
            r11 = r4.lastApply;
          case 49:
            r5 = env;
            r3 = {supported: null, runningVersion: null, installedVersion: null, source: null, appliedAt: null, lastApply: null, shellChanged: null, pendingUpdate: null};
            r6 = r4.supported;
            r1 = true;
            r2 = r6 === r1;
            r3.supported = r2;
            r7 = r5[3];
            r6 = r4.runningVersion;
            if (typeof r7 === "function") { block = 102; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 102:
            r5 = null;
            if (!(typeof r6 === "string")) { block = 120; continue; }
            r5 = null;
            if (!r6) { block = 120; continue; }
            r5 = r6;
          case 120:
            r3.runningVersion = r5;
            r6 = r4.installedVersion;
            if (typeof r7 === "function") { block = 148; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 148:
            r5 = null;
            if (!(typeof r6 === "string")) { block = 166; continue; }
            r5 = null;
            if (!r6) { block = 166; continue; }
            r5 = r6;
          case 166:
            r3.installedVersion = r5;
            r6 = r4.source;
            if (typeof r7 === "function") { block = 193; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 193:
            r5 = null;
            if (!(typeof r6 === "string")) { block = 211; continue; }
            r5 = null;
            if (!r6) { block = 211; continue; }
            r5 = r6;
          case 211:
            r3.source = r5;
            r6 = r4.appliedAt;
            if (typeof r7 === "function") { block = 239; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 239:
            r5 = null;
            if (!(typeof r6 === "string")) { block = 257; continue; }
            r5 = null;
            if (!r6) { block = 257; continue; }
            r5 = r6;
          case 257:
            r3.appliedAt = r5;
            r5 = null;
            if (!r11) { block = 600; continue; }
            r6 = {installed: null, skipped: null, state: null, beforeVersion: null, installedVersion: null, swapped: null, retryable: null, failure: null};
            r8 = r11.installed;
            r2 = r8 === r1;
            r6.installed = r2;
            r8 = r11.skipped;
            r2 = r8 === r1;
            r6.skipped = r2;
            r9 = r11.state;
            if (typeof r7 === "function") { block = 326; continue; }
            r13 = "Trying to call a non-function";
            r8 = H.invalid(r13);
          case 326:
            r8 = null;
            if (!(typeof r9 === "string")) { block = 344; continue; }
            r8 = null;
            if (!r9) { block = 344; continue; }
            r8 = r9;
          case 344:
            r6.state = r8;
            r9 = r11.beforeVersion;
            if (typeof r7 === "function") { block = 372; continue; }
            r13 = "Trying to call a non-function";
            r8 = H.invalid(r13);
          case 372:
            r8 = null;
            if (!(typeof r9 === "string")) { block = 390; continue; }
            r8 = null;
            if (!r9) { block = 390; continue; }
            r8 = r9;
          case 390:
            r6.beforeVersion = r8;
            r9 = r11.installedVersion;
            if (typeof r7 === "function") { block = 418; continue; }
            r13 = "Trying to call a non-function";
            r8 = H.invalid(r13);
          case 418:
            r8 = null;
            if (!(typeof r9 === "string")) { block = 436; continue; }
            r8 = null;
            if (!r9) { block = 436; continue; }
            r8 = r9;
          case 436:
            r6.installedVersion = r8;
            r8 = r11.swapped;
            r2 = r8 === r1;
            r6.swapped = r2;
            r8 = r11.retryable;
            r2 = r8 === r1;
            r6.retryable = r2;
            r9 = r11.failure;
            r8 = null;
            if (!r9) { block = 593; continue; }
            r9 = r11.failure;
            r8 = null;
            if (!(typeof r9 === "object")) { block = 593; continue; }
            r9 = r11.failure;
            r9 = r9.code;
            if (typeof r7 === "function") { block = 524; continue; }
            r13 = "Trying to call a non-function";
            r10 = H.invalid(r13);
          case 524:
            r10 = null;
            if (!(typeof r9 === "string")) { block = 542; continue; }
            r10 = null;
            if (!r9) { block = 542; continue; }
            r10 = r9;
          case 542:
            r9 = {code: null, message: null};
            r9.code = r10;
            r10 = r11.failure;
            r12 = r10.message;
            r10 = "";
            if (!(typeof r12 === "string")) { block = 586; continue; }
            r11 = r11.failure;
            r10 = r11.message;
          case 586:
            r9.message = r10;
            r8 = r9;
          case 593:
            r6.failure = r8;
            r5 = r6;
          case 600:
            r3.lastApply = r5;
            r5 = r4.shellChanged;
            r1 = r5 === r1;
            r3.shellChanged = r1;
            r4 = r4.pendingUpdate;
            r8 = null;
            if (!r4) { block = 642; continue; }
            r8 = null;
            if (!(typeof r4 === "object")) { block = 642; continue; }
            r8 = r4;
          case 642:
            r4 = null;
            if (!r8) { block = 855; continue; }
            r5 = r8.pendingVersion;
            if (typeof r7 === "function") { block = 674; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 674:
            r9 = null;
            if (!(typeof r5 === "string")) { block = 692; continue; }
            r9 = null;
            if (!r5) { block = 692; continue; }
            r9 = r5;
          case 692:
            r5 = r8.snoozedUntil;
            if (typeof r7 === "function") { block = 716; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 716:
            r6 = null;
            if (!(typeof r5 === "string")) { block = 734; continue; }
            r6 = null;
            if (!r5) { block = 734; continue; }
            r6 = r5;
          case 734:
            if (r9) { block = 742; continue; }
            r4 = null;
            if (!r6) { block = 855; continue; }
          case 742:
            r5 = {pendingVersion: null, pendingSince: null, deadlineAt: null, snoozedUntil: null};
            r5.pendingVersion = r9;
            r10 = r8.pendingSince;
            if (typeof r7 === "function") { block = 780; continue; }
            r13 = "Trying to call a non-function";
            r9 = H.invalid(r13);
          case 780:
            r9 = null;
            if (!(typeof r10 === "string")) { block = 798; continue; }
            r9 = null;
            if (!r10) { block = 798; continue; }
            r9 = r10;
          case 798:
            r5.pendingSince = r9;
            r8 = r8.deadlineAt;
            if (typeof r7 === "function") { block = 826; continue; }
            r13 = "Trying to call a non-function";
            r7 = H.invalid(r13);
          case 826:
            r7 = null;
            if (!(typeof r8 === "string")) { block = 844; continue; }
            r7 = null;
            if (!r8) { block = 844; continue; }
            r7 = r8;
          case 844:
            r5.deadlineAt = r7;
            r5.snoozedUntil = r6;
            r4 = r5;
          case 855:
            r3.pendingUpdate = r4;
            return r3;
        }
      }
    }, env);
  }

  // F12309 · normalizePluginUpdateCheck
  function make12309(env) {
    return H.capture(function normalizePluginUpdateCheck(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 14; continue; }
            if (typeof r6 === "object") { block = 16; continue; }
          case 14:
            r6 = {};
          case 16:
            r3 = env;
            r4 = r6.releaseNotes;
            r5 = r3[3];
            r2 = r6.installedVersion;
            if (typeof r5 === "function") { block = 53; continue; }
            r9 = "Trying to call a non-function";
            r7 = H.invalid(r9);
          case 53:
            r0 = null;
            r7 = null;
            if (!(typeof r2 === "string")) { block = 73; continue; }
            r7 = null;
            if (!r2) { block = 73; continue; }
            r7 = r2;
          case 73:
            r2 = {installedVersion: null, latestVersion: null, updateAvailable: null, source: null, checkedAt: null, releaseNotes: null, kinds: null};
            r2.installedVersion = r7;
            r8 = r6.latestVersion;
            if (typeof r5 === "function") { block = 111; continue; }
            r9 = "Trying to call a non-function";
            r7 = H.invalid(r9);
          case 111:
            r7 = null;
            if (!(typeof r8 === "string")) { block = 129; continue; }
            r7 = null;
            if (!r8) { block = 129; continue; }
            r7 = r8;
          case 129:
            r2.latestVersion = r7;
            r7 = r6.updateAvailable;
            r1 = true;
            r1 = r7 === r1;
            r2.updateAvailable = r1;
            r8 = r6.source;
            if (typeof r5 === "function") { block = 172; continue; }
            r9 = "Trying to call a non-function";
            r7 = H.invalid(r9);
          case 172:
            r7 = null;
            if (!(typeof r8 === "string")) { block = 190; continue; }
            r7 = null;
            if (!r8) { block = 190; continue; }
            r7 = r8;
          case 190:
            r2.source = r7;
            r6 = r6.checkedAt;
            if (typeof r5 === "function") { block = 218; continue; }
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          case 218:
            r5 = null;
            if (!(typeof r6 === "string")) { block = 236; continue; }
            r5 = null;
            if (!r6) { block = 236; continue; }
            r5 = r6;
          case 236:
            r2.checkedAt = r5;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[12];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r5 = r3.toReleaseNotes;
            r0 = r4 == r0;
            r3 = void 0;
            if (r0) { block = 280; continue; }
            r3 = r4.notes;
          case 280:
            r3 = Reflect.apply(r5, r1, [r3]);
            r2.releaseNotes = r3;
            if (!r4) { block = 319; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r3 = r4.kinds;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 325; continue; }
          case 319:
            r3 = [];
            block = 346; continue;
          case 325:
            r6 = r4.kinds;
            r5 = r6.filter;
            r4 = make23660(r1);
            r3 = Reflect.apply(r5, r6, [r4]);
          case 346:
            r2.kinds = r3;
            return r2;
        }
      }
    }, env);
  }

  // F12310 · plugins
  function make12310(env) {
    return H.capture(function plugins(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23661(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12311 · commands
  function make12311(env) {
    return H.capture(function commands(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23662(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12312 · pluginUpdateStatus
  function make12312(env) {
    return H.capture(function pluginUpdateStatus() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23663(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12313 · pluginUpdateCheck
  function make12313(env) {
    return H.capture(function pluginUpdateCheck() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23664(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12314 · pluginUpdateApply
  function make12314(env) {
    return H.capture(function pluginUpdateApply() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23665(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12315 · pluginUpdateDefer
  function make12315(env) {
    return H.capture(function pluginUpdateDefer(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23666(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12316 · pluginSelf
  function make12316(env) {
    return H.capture(function pluginSelf() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23667(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12317 · pluginSelfAuto
  function make12317(env) {
    return H.capture(function pluginSelfAuto(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23668(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12318 · narration
  function make12318(env) {
    return H.capture(function narration() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23669(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12319 · setNarration
  function make12319(env) {
    return H.capture(function setNarration(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23670(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12320 · relayConfig
  function make12320(env) {
    return H.capture(function relayConfig() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23671(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12321 · relayConfigSave
  function make12321(env) {
    return H.capture(function relayConfigSave(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23672(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12322 · relaySetEnabled
  function make12322(env) {
    return H.capture(function relaySetEnabled(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23673(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12323 · relayRegeneratePairing
  function make12323(env) {
    return H.capture(function relayRegeneratePairing() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23674(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12324 · relayRevokeAll
  function make12324(env) {
    return H.capture(function relayRevokeAll() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23675(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12325 · relayReconnect
  function make12325(env) {
    return H.capture(function relayReconnect() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23676(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12326 · relayRestartSidecar
  function make12326(env) {
    return H.capture(function relayRestartSidecar() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23677(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12327 · relayCheckPort
  function make12327(env) {
    return H.capture(function relayCheckPort(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23678(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12328 · relayProbe
  function make12328(env) {
    return H.capture(function relayProbe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23679(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12329 · pluginMarket
  function make12329(env) {
    return H.capture(function pluginMarket() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23680(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F12330 · pluginMarketRegistries
  function make12330(env) {
    return H.capture(function pluginMarketRegistries() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23681(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12331 · pluginMarketInspect
  function make12331(env) {
    return H.capture(function pluginMarketInspect(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23682(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12332 · pluginMarketInstall
  function make12332(env) {
    return H.capture(function pluginMarketInstall(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23683(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12333 · pluginMarketVersions
  function make12333(env) {
    return H.capture(function pluginMarketVersions(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23684(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12334 · pluginMarketUpdate
  function make12334(env) {
    return H.capture(function pluginMarketUpdate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23685(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12335 · pluginMarketDetail
  function make12335(env) {
    return H.capture(function pluginMarketDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23686(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F12336 · pluginMarketRemove
  function make12336(env) {
    return H.capture(function pluginMarketRemove(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23687(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12337 · pluginMarketProgress
  function make12337(env) {
    return H.capture(function pluginMarketProgress(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23688(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12338 · pluginMarketCancel
  function make12338(env) {
    return H.capture(function pluginMarketCancel(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23689(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12339 · pluginMarketEnabled
  function make12339(env) {
    return H.capture(function pluginMarketEnabled(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23690(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12340 · pluginCatalog
  function make12340(env) {
    return H.capture(function pluginCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23691(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F12341 · hostWeb
  function make12341(env) {
    return H.capture(function hostWeb() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23692(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12342 · relayDiagnostics
  function make12342(env) {
    return H.capture(function relayDiagnostics() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23693(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12343 · textOrNull
  function make12343(env) {
    return H.capture(function textOrNull(arg1) {
    }, env);
  }

  // F23660
  function make23660(env) {
    return H.capture(function fn23660(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23661
  function make23661(env) {
    return H.capture(function fn23661() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32254(scope));
    }, env);
  }

  // F23662
  function make23662(env) {
    return H.capture(function fn23662() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32255(scope));
    }, env);
  }

  // F23663
  function make23663(env) {
    return H.capture(function fn23663() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32256(scope));
    }, env);
  }

  // F23664
  function make23664(env) {
    return H.capture(function fn23664() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32257(scope));
    }, env);
  }

  // F23665
  function make23665(env) {
    return H.capture(function fn23665() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32258(scope));
    }, env);
  }

  // F23666
  function make23666(env) {
    return H.capture(function fn23666() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32259(scope));
    }, env);
  }

  // F23667
  function make23667(env) {
    return H.capture(function fn23667() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32260(scope));
    }, env);
  }

  // F23668
  function make23668(env) {
    return H.capture(function fn23668() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32261(scope));
    }, env);
  }

  // F23669
  function make23669(env) {
    return H.capture(function fn23669() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32262(scope));
    }, env);
  }

  // F23670
  function make23670(env) {
    return H.capture(function fn23670() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32263(scope));
    }, env);
  }

  // F23671
  function make23671(env) {
    return H.capture(function fn23671() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32264(scope));
    }, env);
  }

  // F23672
  function make23672(env) {
    return H.capture(function fn23672() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32265(scope));
    }, env);
  }

  // F23673
  function make23673(env) {
    return H.capture(function fn23673() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32266(scope));
    }, env);
  }

  // F23674
  function make23674(env) {
    return H.capture(function fn23674() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32267(scope));
    }, env);
  }

  // F23675
  function make23675(env) {
    return H.capture(function fn23675() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32268(scope));
    }, env);
  }

  // F23676
  function make23676(env) {
    return H.capture(function fn23676() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32269(scope));
    }, env);
  }

  // F23677
  function make23677(env) {
    return H.capture(function fn23677() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32270(scope));
    }, env);
  }

  // F23678
  function make23678(env) {
    return H.capture(function fn23678() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32271(scope));
    }, env);
  }

  // F23679
  function make23679(env) {
    return H.capture(function fn23679() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32272(scope));
    }, env);
  }

  // F23680
  function make23680(env) {
    return H.capture(function fn23680() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32273(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23681
  function make23681(env) {
    return H.capture(function fn23681() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32274(scope));
    }, env);
  }

  // F23682
  function make23682(env) {
    return H.capture(function fn23682() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32275(scope));
    }, env);
  }

  // F23683
  function make23683(env) {
    return H.capture(function fn23683() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32276(scope));
    }, env);
  }

  // F23684
  function make23684(env) {
    return H.capture(function fn23684() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32277(scope));
    }, env);
  }

  // F23685
  function make23685(env) {
    return H.capture(function fn23685() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32278(scope));
    }, env);
  }

  // F23686
  function make23686(env) {
    return H.capture(function fn23686(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32279(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23687
  function make23687(env) {
    return H.capture(function fn23687() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32280(scope));
    }, env);
  }

  // F23688
  function make23688(env) {
    return H.capture(function fn23688() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32281(scope));
    }, env);
  }

  // F23689
  function make23689(env) {
    return H.capture(function fn23689() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32282(scope));
    }, env);
  }

  // F23690
  function make23690(env) {
    return H.capture(function fn23690() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32283(scope));
    }, env);
  }

  // F23691
  function make23691(env) {
    return H.capture(function fn23691() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32284(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23692
  function make23692(env) {
    return H.capture(function fn23692() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32285(scope));
    }, env);
  }

  // F23693
  function make23693(env) {
    return H.capture(function fn23693() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32286(scope));
    }, env);
  }

  // F32254 · ?anon_0_
  function make32254(env) {
    return H.capture(function fn32254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 630; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 593; continue; }
              handler = 582;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 321; continue; }
              r5 = 1;
              if (r5 === r7) { block = 228; continue; }
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r11 = r8.p;
              r9 = r11[0];
              r8 = r11[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.toCatalogFetch;
              r8 = r7[1];
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.normalizePluginList;
              r12 = r7[1];
              r7 = void 0;
              if (!r12) { block = 170; continue; }
              r12 = r1[0];
              r12 = r12[1];
              r7 = r12.items;
            case 170:
              handler = 582;
              r7 = Reflect.apply(r11, r10, [r7]);
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 200:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 219:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 228:
              handler = 582;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 293:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 312:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 321:
              handler = 582;
              r5 = 1;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 554; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r16 = r13.API_BASE;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.plugins;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r13, r14, [r7]);
              r13 = r7.catalogRevQuery;
              r7 = r11[0];
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 554:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 573:
              handler = 582;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 582:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 593:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 628; continue; }
              if (r3 === r4) { block = 616; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 616:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 628:
              handler = -1;
              throw r0;
            case 630:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32255 · ?anon_0_
  function make32255(env) {
    return H.capture(function fn32255() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 561; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 524; continue; }
              handler = 513;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 271; continue; }
              r5 = 1;
              if (r5 === r7) { block = 178; continue; }
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 150; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.items;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 118; continue; }
              r8 = [];
              block = 131; continue;
            case 118:
              handler = 513;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.items;
            case 131:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 150:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 169:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 178:
              handler = 513;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 243; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 243:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 262:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 271:
              handler = 513;
              r5 = 1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.commands;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 485:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 504:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 513:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 524:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 547; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 547:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 559:
              handler = -1;
              throw r0;
            case 561:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32256 · ?anon_0_
  function make32256(env) {
    return H.capture(function fn32256() {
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
              if (r0 === r4) { block = 527; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 490; continue; }
              handler = 479;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 259; continue; }
              r5 = 1;
              if (r5 === r7) { block = 166; continue; }
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 138; continue; }
              r10 = r1[0];
              r7 = r1[1];
              r10[1] = r0;
              r7 = r7.p;
              r9 = r7[4];
              r11 = r10[1];
              r8 = void 0;
              r7 = void 0;
              if (!r11) { block = 114; continue; }
              r10 = r10[1];
              r7 = r10.status;
            case 114:
              handler = 479;
              r8 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 138:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 157:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 166:
              handler = 479;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 231:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 259:
              handler = 479;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.pluginUpdateStatus;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 451:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 470:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 479:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 490:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 513; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 513:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 525:
              handler = -1;
              throw r0;
            case 527:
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

  // F32257 · ?anon_0_
  function make32257(env) {
    return H.capture(function fn32257() {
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
              if (r0 === r4) { block = 557; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 520; continue; }
              handler = 509;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 260; continue; }
              r5 = 1;
              if (r5 === r7) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r10 = r1[0];
              r7 = r1[1];
              r10[1] = r0;
              r7 = r7.p;
              r9 = r7[5];
              r11 = r10[1];
              r8 = void 0;
              r7 = void 0;
              if (!r11) { block = 115; continue; }
              r10 = r10[1];
              r7 = r10.update;
            case 115:
              handler = 509;
              r8 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 139:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 158:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 167:
              handler = 509;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 260:
              handler = 509;
              r5 = 1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 481; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginUpdateCheck;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null, longRequest: true};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 481:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 500:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 509:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 520:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 543; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 543:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 555:
              handler = -1;
              throw r0;
            case 557:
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

  // F32258 · ?anon_0_
  function make32258(env) {
    return H.capture(function fn32258() {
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
              if (r0 === r4) { block = 515; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 478; continue; }
              handler = 467;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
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
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 467;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 467;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 439; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginUpdateApply;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {force: true};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 439:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 458:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 467:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 478:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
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

  // F32259 · ?anon_0_
  function make32259(env) {
    return H.capture(function fn32259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 615; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 578; continue; }
              handler = 567;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r11 = 0;
              if (r11 === r7) { block = 287; continue; }
              r5 = 1;
              if (r5 === r7) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 166; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r10 = r7[1];
              r8 = null;
              if (!r10) { block = 147; continue; }
              r7 = r7[1];
              r7 = r7.pendingUpdate;
              r8 = null;
              if (!r7) { block = 147; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.pendingUpdate;
              r8 = null;
              if (!(typeof r7 === "object")) { block = 147; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.pendingUpdate;
            case 147:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 166:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 185:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 194:
              handler = 567;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 259:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 287:
              handler = 567;
              r5 = 1;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 539; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r14[1];
              r9 = r10.request;
              r13 = r14[1];
              r8 = r13.base;
              r7 = r14.p;
              r12 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r12, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.pluginUpdateDefer;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r14[1];
              r15 = r16.headers;
              r13 = true;
              r13 = Reflect.apply(r15, r16, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r15 = r14[0];
              if (!(typeof r15 === "number")) { block = 480; continue; }
              if (r15 > r11) { block = 484; continue; }
            case 480:
              handler = 567;
              r11 = {};
              block = 497; continue;
            case 484:
              handler = 567;
              r14 = {minutes: null};
              r14.minutes = r15;
              r11 = r14;
            case 497:
              handler = 567;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 539:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 558:
              handler = 567;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 567:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 578:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 601; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 601:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 613:
              handler = -1;
              throw r0;
            case 615:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32260 · ?anon_0_
  function make32260(env) {
    return H.capture(function fn32260() {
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
              if (r0 === r4) { block = 562; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 525; continue; }
              handler = 514;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizePluginSelf;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 141; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.plugin;
            case 141:
              handler = 514;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 514;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 514;
              r5 = 1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 486; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.pluginSelf;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 486:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 505:
              handler = 514;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 514:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 525:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 548; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 548:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 560:
              handler = -1;
              throw r0;
            case 562:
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

  // F32261 · ?anon_0_
  function make32261(env) {
    return H.capture(function fn32261() {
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
              if (r0 === r4) { block = 603; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 566; continue; }
              handler = 555;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizePluginSelf;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 141; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.plugin;
            case 141:
              handler = 555;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 555;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 555;
              r5 = 1;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 527; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginSelfAuto;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {enabled: null};
              r14 = r14[0];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 527:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 546:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 555:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 566:
              handler = -1;
              r5 = 1;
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

  // F32262 · ?anon_0_
  function make32262(env) {
    return H.capture(function fn32262() {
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
              if (r0 === r4) { block = 516; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 479; continue; }
              handler = 468;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 248; continue; }
              r5 = 1;
              if (r5 === r7) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = null;
              r9 = r7 == r8;
              r8 = void 0;
              if (r9) { block = 102; continue; }
              r8 = r7.enabled;
            case 102:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = true;
              r8 = r8 === r7;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 127:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 146:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 155:
              handler = 468;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 248:
              handler = 468;
              r5 = 1;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 440; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.narration;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 440:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 459:
              handler = 468;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 468:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 479:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 502; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 502:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 514:
              handler = -1;
              throw r0;
            case 516:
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

  // F32263 · ?anon_0_
  function make32263(env) {
    return H.capture(function fn32263() {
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
              if (r0 === r4) { block = 557; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 520; continue; }
              handler = 509;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 248; continue; }
              r5 = 1;
              if (r5 === r7) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = null;
              r9 = r7 == r8;
              r8 = void 0;
              if (r9) { block = 102; continue; }
              r8 = r7.enabled;
            case 102:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = true;
              r8 = r8 === r7;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 127:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 146:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 155:
              handler = 509;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 248:
              handler = 509;
              r5 = 1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 481; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.narration;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {enabled: null};
              r14 = r14[0];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 481:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 500:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 509:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 520:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 543; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 543:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 555:
              handler = -1;
              throw r0;
            case 557:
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

  // F32264 · ?anon_0_
  function make32264(env) {
    return H.capture(function fn32264() {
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
              if (r0 === r4) { block = 645; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 608; continue; }
              handler = 597;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 369; continue; }
              r5 = 1;
              if (r5 === r7) { block = 276; continue; }
              if (r3 === r5) { block = 267; continue; }
              if (r3 === r4) { block = 248; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r12 = r8.normalizeRelayConfig;
              r7 = r7[1];
              r11 = void 0;
              if (!r7) { block = 147; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r11 = r7.config;
            case 147:
              handler = 597;
              r8 = {config: null, addresses: null};
              r7 = r1[0];
              r9 = r1[1];
              r11 = Reflect.apply(r12, r10, [r11]);
              r8.config = r11;
              r9 = r9.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.normalizeRelayAddressBook;
              r11 = r7[1];
              r7 = void 0;
              if (!r11) { block = 220; continue; }
              r11 = r1[0];
              r11 = r11[1];
              r7 = r11.addresses;
            case 220:
              handler = 597;
              r7 = Reflect.apply(r9, r10, [r7]);
              r8.addresses = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 248:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 267:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 276:
              handler = 597;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 341; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 341:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 360:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 369:
              handler = 597;
              r5 = 1;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 569; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.relayConfig;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 569:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 588:
              handler = 597;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 597:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 608:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 643; continue; }
              if (r3 === r4) { block = 631; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 631:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 643:
              handler = -1;
              throw r0;
            case 645:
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

  // F32265 · ?anon_0_
  function make32265(env) {
    return H.capture(function fn32265() {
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
              if (r0 === r4) { block = 853; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 816; continue; }
              handler = 805;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 513; continue; }
              r5 = 1;
              if (r5 === r7) { block = 420; continue; }
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 392; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[1] = r0;
              r7 = r7.p;
              r10 = r7[0];
              r7 = r7[1];
              r9 = r7[5];
              r7 = void 0;
              r9 = Reflect.apply(r10, r7, [r9]);
              r12 = r9.normalizeRelayConfig;
              r8 = r8[1];
              r11 = void 0;
              if (!r8) { block = 147; continue; }
              r8 = r1[0];
              r8 = r8[1];
              r11 = r8.config;
            case 147:
              handler = 805;
              r8 = {config: null, addresses: null};
              r9 = r1[0];
              r10 = r1[1];
              r11 = Reflect.apply(r12, r7, [r11]);
              r8.config = r11;
              r10 = r10.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[5];
              r10 = Reflect.apply(r11, r7, [r10]);
              r11 = r10.normalizeRelayAddressBook;
              r9 = r9[1];
              r10 = void 0;
              if (!r9) { block = 220; continue; }
              r9 = r1[0];
              r9 = r9[1];
              r10 = r9.addresses;
            case 220:
              handler = 805;
              r9 = r1[0];
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.addresses = r10;
              r11 = r9[1];
              r10 = null;
              r12 = r11 == r10;
              r9 = void 0;
              if (r12) { block = 254; continue; }
              r9 = r11.verified;
            case 254:
              handler = 805;
              if (typeof r9 === "boolean") { block = 266; continue; }
              r11 = {};
              block = 293; continue;
            case 266:
              handler = 805;
              r12 = r1[0];
              r9 = {verified: null};
              r12 = r12[1];
              r12 = r12.verified;
              r9.verified = r12;
              r11 = r9;
            case 293:
              handler = 805;
              r9 = r1[0];
              r18 = r8;
              r17 = r11;
              r11 = H.spread(r18, r17);
              r9 = r9[1];
              r10 = r9 == r10;
              r7 = void 0;
              if (r10) { block = 325; continue; }
              r7 = r9.target;
            case 325:
              handler = 805;
              if (typeof r7 === "string") { block = 337; continue; }
              r7 = {};
              block = 363; continue;
            case 337:
              handler = 805;
              r10 = r1[0];
              r9 = {target: null};
              r10 = r10[1];
              r10 = r10.target;
              r9.target = r10;
              r7 = r9;
            case 363:
              handler = 805;
              r18 = r8;
              r17 = r7;
              r7 = H.spread(r18, r17);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 392:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 411:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 420:
              handler = 805;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 485:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 504:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 513:
              handler = 805;
              r5 = 1;
              if (r3 === r5) { block = 796; continue; }
              if (r3 === r4) { block = 777; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[2];
              r9 = r10.request;
              r13 = r11[2];
              r8 = r13.base;
              r7 = r11.p;
              r15 = r7[0];
              r12 = r7[1];
              r12 = r12[2];
              r12 = Reflect.apply(r15, r14, [r12]);
              r16 = r12.API_BASE;
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayConfigSave;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[2];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r15 = r11[1];
              r16 = r11[0];
              if (r15) { block = 714; continue; }
              r11 = r16;
              block = 735; continue;
            case 714:
              handler = 805;
              r14 = {};
              r18 = r14;
              r17 = r16;
              r16 = H.spread(r18, r17);
              H.own(r14, "stage", r15);
              r11 = r14;
            case 735:
              handler = 805;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 777:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 796:
              handler = 805;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 805:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 816:
              handler = -1;
              r5 = 1;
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

  // F32266 · ?anon_0_
  function make32266(env) {
    return H.capture(function fn32266() {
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
              if (r0 === r4) { block = 603; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 566; continue; }
              handler = 555;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeRelayConfig;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 141; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.config;
            case 141:
              handler = 555;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 555;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 555;
              r5 = 1;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 527; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayEnabled;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {enabled: null};
              r14 = r14[0];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 527:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 546:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 555:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 566:
              handler = -1;
              r5 = 1;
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

  // F32267 · ?anon_0_
  function make32267(env) {
    return H.capture(function fn32267() {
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
              if (r0 === r4) { block = 564; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 527; continue; }
              handler = 516;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 267; continue; }
              r5 = 1;
              if (r5 === r7) { block = 174; continue; }
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 146; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r9 = r7[1];
              r8 = null;
              r10 = r9 == r8;
              r7 = void 0;
              if (r10) { block = 103; continue; }
              r7 = r9.pairingCode;
            case 103:
              handler = 516;
              r8 = null;
              if (!(typeof r7 === "string")) { block = 127; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.pairingCode;
            case 127:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 146:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 165:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 174:
              handler = 516;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 239:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 258:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 267:
              handler = 516;
              r5 = 1;
              if (r3 === r5) { block = 507; continue; }
              if (r3 === r4) { block = 488; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayPairingCode;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 488:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 507:
              handler = 516;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 516:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 527:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 550; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 550:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 562:
              handler = -1;
              throw r0;
            case 564:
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

  // F32268 · ?anon_0_
  function make32268(env) {
    return H.capture(function fn32268() {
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
              if (r0 === r4) { block = 515; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 478; continue; }
              handler = 467;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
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
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 467;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 467;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 439; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayRevokeAll;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {confirm: true};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 439:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 458:
              handler = 467;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 467:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 478:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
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

  // F32269 · ?anon_0_
  function make32269(env) {
    return H.capture(function fn32269() {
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
              if (r0 === r4) { block = 507; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 470; continue; }
              handler = 459;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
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
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 459;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 459;
              r5 = 1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayReconnect;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 431:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 450:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 459:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 470:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 493; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 493:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 505:
              handler = -1;
              throw r0;
            case 507:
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

  // F32270 · ?anon_0_
  function make32270(env) {
    return H.capture(function fn32270() {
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
              if (r0 === r4) { block = 507; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 470; continue; }
              handler = 459;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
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
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 459;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 459;
              r5 = 1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayRestartSidecar;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 431:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 450:
              handler = 459;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 459:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 470:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 493; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 493:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 505:
              handler = -1;
              throw r0;
            case 507:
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

  // F32271 · ?anon_0_
  function make32271(env) {
    return H.capture(function fn32271() {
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
              if (r0 === r4) { block = 581; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 544; continue; }
              handler = 533;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 264; continue; }
              r5 = 1;
              if (r5 === r7) { block = 171; continue; }
              if (r3 === r5) { block = 162; continue; }
              if (r3 === r4) { block = 143; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizePortCheck;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 162:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 171:
              handler = 533;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 264:
              handler = 533;
              r5 = 1;
              if (r3 === r5) { block = 524; continue; }
              if (r3 === r4) { block = 505; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayCheckPort;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {port: null};
              r14 = r14[0];
              r11.port = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 505:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 524:
              handler = 533;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 533:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 544:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 567; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 567:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 579:
              handler = -1;
              throw r0;
            case 581:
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

  // F32272 · ?anon_0_
  function make32272(env) {
    return H.capture(function fn32272() {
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
              if (r0 === r4) { block = 603; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 566; continue; }
              handler = 555;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeProbeResults;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 141; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.results;
            case 141:
              handler = 555;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 555;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 555;
              r5 = 1;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 527; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.relayProbe;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {urls: null};
              r14 = r14[0];
              r11.urls = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 527:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 546:
              handler = 555;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 555:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 566:
              handler = -1;
              r5 = 1;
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

  // F32273 · ?anon_0_
  function make32273(env) {
    return H.capture(function fn32273() {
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
              if (r0 === r4) { block = 691; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 654; continue; }
              handler = 643;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 511; continue; }
              r5 = 1;
              if (r5 === r7) { block = 307; continue; }
              if (r4 === r7) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[2] = r0;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.normalizeMarketList;
              r7 = r7[2];
              r8 = void 0;
              if (!r7) { block = 153; continue; }
              r7 = r1[1];
              r7 = r7[2];
              r8 = r7.bundles;
            case 153:
              handler = 643;
              r7 = r1[1];
              r7 = r7[0];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 186:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 205:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 214:
              handler = 643;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 279:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 298:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 307:
              handler = 643;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 483; continue; }
              r11 = r1[2];
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r14 = void 0;
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.pluginMarket;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 483:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 502:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 511:
              handler = 643;
              r5 = 1;
              if (r3 === r5) { block = 634; continue; }
              if (r3 === r4) { block = 615; continue; }
              r10 = env.p;
              r1[2] = r10;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 580; continue; }
              r10 = r10.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r7, [r10]);
              r9 = r10.SOURCE_LANGUAGE;
            case 580:
              handler = 643;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 615:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 634:
              handler = 643;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 643:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 654:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 689; continue; }
              if (r3 === r4) { block = 677; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 677:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 689:
              handler = -1;
              throw r0;
            case 691:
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

  // F32274 · ?anon_0_
  function make32274(env) {
    return H.capture(function fn32274() {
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
              if (r0 === r4) { block = 530; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 493; continue; }
              handler = 482;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[0];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 482;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[7];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeMarketRegistries;
              r1[0] = r9;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 482;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 454; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.pluginMarketRegistries;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 454:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 473:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 482:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 493:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 528:
              handler = -1;
              throw r0;
            case 530:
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

  // F32275 · ?anon_0_
  function make32275(env) {
    return H.capture(function fn32275() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 571; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 534; continue; }
              handler = 523;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[0];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 523;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[7];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeMarketInspect;
              r1[0] = r9;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 523;
              r5 = 1;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r14 = env.p;
              r1[2] = r14;
              r7 = H.scope(null);
              r1[1] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginMarketInspect;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {spec: null};
              r14 = r14[0];
              r11.spec = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 495:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 514:
              handler = 523;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 523:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 534:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 569; continue; }
              if (r3 === r4) { block = 557; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 557:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 569:
              handler = -1;
              throw r0;
            case 571:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32276 · ?anon_0_
  function make32276(env) {
    return H.capture(function fn32276() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 734; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 697; continue; }
              handler = 686;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r9 = 0;
              if (r9 === r7) { block = 295; continue; }
              r5 = 1;
              if (r5 === r7) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r7 = r1[0];
              r7[2] = r0;
              r8 = r7[2];
              r7 = null;
              r10 = r8 == r7;
              r7 = void 0;
              if (r10) { block = 106; continue; }
              r7 = r8.requestId;
            case 106:
              handler = 686;
              if (!(typeof r7 === "string")) { block = 131; continue; }
              r7 = r1[0];
              r7 = r7[2];
              r7 = r7.requestId;
              if (r7) { block = 141; continue; }
            case 131:
              handler = 686;
              r7 = r1[0];
              r8 = r7[0];
              block = 155; continue;
            case 141:
              handler = 686;
              r7 = r1[0];
              r7 = r7[2];
              r8 = r7.requestId;
            case 155:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 174:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 193:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 202:
              handler = 686;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r10 = r8[1];
              r8 = r10.unwrap;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r10, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 267:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 295:
              handler = 686;
              r5 = 1;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 658; continue; }
              r12 = env.p;
              r1[1] = r12;
              r10 = H.scope(null);
              r1[0] = r10;
              r15 = void 0;
              r10[0] = r15;
              r10[1] = r15;
              r10[2] = r15;
              r7 = r12[0];
              r8 = r7.requestId;
              if (r8) { block = 394; continue; }
              r11 = r12.p;
              r13 = r11[0];
              r11 = r11[1];
              r11 = r11[8];
              r11 = Reflect.apply(r13, r15, [r11]);
              r13 = r11.newRequestId;
              r11 = "plugin-install";
              r8 = Reflect.apply(r13, r15, [r11]);
            case 394:
              handler = 686;
              r10[0] = r8;
              r13 = {spec: null, requestId: null};
              r10 = r7.spec;
              r13.spec = r10;
              r13.requestId = r8;
              r8 = r7.registry;
              if (!r8) { block = 439; continue; }
              r8 = r7.registry;
              r13.registry = r8;
            case 439:
              handler = 686;
              r8 = r7.approvedBuilds;
              if (!r8) { block = 475; continue; }
              r8 = r7.approvedBuilds;
              r8 = r8.length;
              if (!(r8 > r9)) { block = 475; continue; }
              r7 = r7.approvedBuilds;
              r13.approvedBuilds = r7;
            case 475:
              handler = 686;
              r10 = r12[1];
              r9 = r10.request;
              r14 = r12[1];
              r8 = r14.base;
              r7 = r12.p;
              r16 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r16, r15, [r11]);
              r17 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.pluginMarketInstall;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r12[1];
              r14 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r14, r15, [r12]);
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 658:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 677:
              handler = 686;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 686:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 697:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 732; continue; }
              if (r3 === r4) { block = 720; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 720:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 732:
              handler = -1;
              throw r0;
            case 734:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32277 · ?anon_0_
  function make32277(env) {
    return H.capture(function fn32277() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 648; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 611; continue; }
              handler = 600;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[0];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 600;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[9];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeMarketVersions;
              r1[0] = r9;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 600;
              r5 = 1;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r16 = void 0;
              r7[0] = r16;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r16, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "name=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r15 = [];
              r15[0] = r8;
              r10 = r11[1];
              if (!r10) { block = 395; continue; }
              r9 = r15.push;
              r8 = H.globalValue("encodeURIComponent");
              r12 = Reflect.apply(r8, r16, [r10]);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r8 = "registry=";
              r8 = Reflect.apply(r10, r8, [r12]);
              r8 = Reflect.apply(r9, r15, [r8]);
            case 395:
              handler = 600;
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r17 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r17, r16, [r14]);
              r17 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r16, [r13]);
              r13 = r13.PATH;
              r20 = r13.pluginMarketVersions;
              r14 = r15.join;
              r13 = "&";
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 572:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 591:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 600:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 611:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 646:
              handler = -1;
              throw r0;
            case 648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32278 · ?anon_0_
  function make32278(env) {
    return H.capture(function fn32278() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 899; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 862; continue; }
              handler = 851;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 439; continue; }
              r5 = 1;
              if (r5 === r7) { block = 346; continue; }
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 318; continue; }
              r7 = r1[0];
              r7[2] = r0;
              r9 = r7[2];
              r10 = null;
              r11 = r9 == r10;
              r8 = void 0;
              if (r11) { block = 112; continue; }
              r8 = r9.requestId;
            case 112:
              handler = 851;
              if (!(typeof r8 === "string")) { block = 137; continue; }
              r8 = r1[0];
              r8 = r8[2];
              r8 = r8.requestId;
              if (r8) { block = 147; continue; }
            case 137:
              handler = 851;
              r8 = r1[0];
              r11 = r8[0];
              block = 161; continue;
            case 147:
              handler = 851;
              r8 = r1[0];
              r8 = r8[2];
              r11 = r8.requestId;
            case 161:
              handler = 851;
              r8 = {requestId: null, name: null, version: null};
              r9 = r1[0];
              r8.requestId = r11;
              r11 = r9[2];
              r12 = r11 == r10;
              r9 = void 0;
              if (r12) { block = 197; continue; }
              r9 = r11.name;
            case 197:
              handler = 851;
              if (typeof r9 === "string") { block = 220; continue; }
              r9 = r1[1];
              r9 = r9[0];
              r11 = r9.name;
              block = 233; continue;
            case 220:
              handler = 851;
              r9 = r1[0];
              r9 = r9[2];
              r11 = r9.name;
            case 233:
              handler = 851;
              r9 = r1[0];
              r8.name = r11;
              r9 = r9[2];
              r10 = r9 == r10;
              r7 = void 0;
              if (r10) { block = 259; continue; }
              r7 = r9.version;
            case 259:
              handler = 851;
              if (typeof r7 === "string") { block = 282; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.version;
              block = 295; continue;
            case 282:
              handler = 851;
              r9 = r1[0];
              r9 = r9[2];
              r7 = r9.version;
            case 295:
              handler = 851;
              r8.version = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 318:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 337:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 346:
              handler = 851;
              if (r3 === r5) { block = 430; continue; }
              if (r3 === r4) { block = 411; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 411:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 430:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 439:
              handler = 851;
              r5 = 1;
              if (r3 === r5) { block = 842; continue; }
              if (r3 === r4) { block = 823; continue; }
              r12 = env.p;
              r1[1] = r12;
              r8 = H.scope(null);
              r1[0] = r8;
              r15 = void 0;
              r8[0] = r15;
              r8[1] = r15;
              r8[2] = r15;
              r7 = r12[0];
              r7 = r7.requestId;
              if (r7) { block = 538; continue; }
              r9 = r12.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[8];
              r9 = Reflect.apply(r10, r15, [r9]);
              r10 = r9.newRequestId;
              r9 = "plugin-update";
              r7 = Reflect.apply(r10, r15, [r9]);
            case 538:
              handler = 851;
              r8[0] = r7;
              r13 = {name: null, version: null, requestId: null};
              r8 = r12[0];
              r8 = r8.name;
              r13.name = r8;
              r8 = r12[0];
              r8 = r8.version;
              r13.version = r8;
              r13.requestId = r7;
              r7 = r12[0];
              r7 = r7.registry;
              if (!r7) { block = 611; continue; }
              r7 = r12[0];
              r7 = r7.registry;
              r13.registry = r7;
            case 611:
              handler = 851;
              r7 = r12[0];
              r7 = r7.spec;
              if (!r7) { block = 640; continue; }
              r7 = r12[0];
              r7 = r7.spec;
              r13.spec = r7;
            case 640:
              handler = 851;
              r10 = r12[1];
              r9 = r10.request;
              r14 = r12[1];
              r8 = r14.base;
              r7 = r12.p;
              r16 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r16, r15, [r11]);
              r17 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.pluginMarketUpdate;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r12[1];
              r14 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r14, r15, [r12]);
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 823:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 842:
              handler = 851;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 851:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 862:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 897; continue; }
              if (r3 === r4) { block = 885; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 885:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 897:
              handler = -1;
              throw r0;
            case 899:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32279 · ?anon_0_
  function make32279(env) {
    return H.capture(function fn32279(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 733; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 696; continue; }
              handler = 685;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 542; continue; }
              r5 = 1;
              if (r5 === r7) { block = 265; continue; }
              if (r4 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r8 = r1[2];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 111:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 139:
              handler = 685;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r7[3] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[7];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeMarketDetail;
              r1[2] = r9;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[3];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 237:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 256:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 265:
              handler = 685;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 514; continue; }
              r13 = r1[3];
              r11 = r1[4];
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r13[0];
              r17 = void 0;
              r14 = Reflect.apply(r9, r17, [r8]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r13[1];
              r12 = Reflect.apply(r9, r17, [r8]);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r9 = "&language=";
              r8 = "?name=";
              r8 = Reflect.apply(r10, r8, [r14, r9, r12]);
              r13[2] = r8;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r14 = r11.p;
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[2];
              r15 = Reflect.apply(r16, r17, [r15]);
              r16 = r15.API_BASE;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r17, [r14]);
              r14 = r14.PATH;
              r15 = r14.pluginMarketDetail;
              r14 = r13[2];
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 514:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 533:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 542:
              handler = 685;
              r5 = 1;
              if (r3 === r5) { block = 676; continue; }
              if (r3 === r4) { block = 657; continue; }
              r10 = env.p;
              r1[4] = r10;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 622; continue; }
              r10 = r10.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r7, [r10]);
              r9 = r10.SOURCE_LANGUAGE;
            case 622:
              handler = 685;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 657:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 676:
              handler = 685;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 685:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 696:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 731; continue; }
              if (r3 === r4) { block = 719; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 719:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 731:
              handler = -1;
              throw r0;
            case 733:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32280 · ?anon_0_
  function make32280(env) {
    return H.capture(function fn32280() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 642; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 605; continue; }
              handler = 594;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 295; continue; }
              r5 = 1;
              if (r5 === r7) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r7 = r1[0];
              r7[2] = r0;
              r8 = r7[2];
              r7 = null;
              r9 = r8 == r7;
              r7 = void 0;
              if (r9) { block = 106; continue; }
              r7 = r8.requestId;
            case 106:
              handler = 594;
              if (!(typeof r7 === "string")) { block = 131; continue; }
              r7 = r1[0];
              r7 = r7[2];
              r7 = r7.requestId;
              if (r7) { block = 141; continue; }
            case 131:
              handler = 594;
              r7 = r1[0];
              r8 = r7[0];
              block = 155; continue;
            case 141:
              handler = 594;
              r7 = r1[0];
              r7 = r7[2];
              r8 = r7.requestId;
            case 155:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 174:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 193:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 202:
              handler = 594;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 267:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 295:
              handler = 594;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 566; continue; }
              r15 = env.p;
              r1[1] = r15;
              r8 = H.scope(null);
              r1[0] = r8;
              r13 = void 0;
              r8[0] = r13;
              r8[1] = r13;
              r8[2] = r13;
              r7 = r15.p;
              r11 = r7[0];
              r7 = r7[1];
              r9 = r7[8];
              r9 = Reflect.apply(r11, r13, [r9]);
              r10 = r9.newRequestId;
              r9 = "plugin-remove";
              r14 = Reflect.apply(r10, r13, [r9]);
              r8[0] = r14;
              r10 = r15[1];
              r9 = r10.request;
              r12 = r15[1];
              r8 = r12.base;
              r16 = r7[2];
              r16 = Reflect.apply(r11, r13, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r16 = r7.pluginMarketRemove;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r15[1];
              r13 = r16.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r16, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {name: null, requestId: null};
              r15 = r15[0];
              r11.name = r15;
              r11.requestId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 566:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 585:
              handler = 594;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 594:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 605:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 640; continue; }
              if (r3 === r4) { block = 628; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 628:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 640:
              handler = -1;
              throw r0;
            case 642:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32281 · ?anon_0_
  function make32281(env) {
    return H.capture(function fn32281() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 552; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 515; continue; }
              handler = 504;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[0];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 504;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[7];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeMarketProgress;
              r1[0] = r9;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 504;
              r5 = 1;
              if (r3 === r5) { block = 495; continue; }
              if (r3 === r4) { block = 476; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r15 = void 0;
              r7[0] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r14 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r17 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.pluginMarketProgress;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?requestId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 476:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 495:
              handler = 504;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 504:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 515:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 550; continue; }
              if (r3 === r4) { block = 538; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 538:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 550:
              handler = -1;
              throw r0;
            case 552:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32282 · ?anon_0_
  function make32282(env) {
    return H.capture(function fn32282() {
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
              if (r5 === r7) { block = 269; continue; }
              r5 = 1;
              if (r5 === r7) { block = 176; continue; }
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 148; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              r7 = null;
              r9 = r8 == r7;
              r7 = void 0;
              if (r9) { block = 102; continue; }
              r7 = r8.status;
            case 102:
              handler = 530;
              r8 = "not-running";
              if (!(typeof r7 === "string")) { block = 129; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.status;
            case 129:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 148:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 167:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 176:
              handler = 530;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 241:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 260:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = 530;
              r5 = 1;
              if (r3 === r5) { block = 521; continue; }
              if (r3 === r4) { block = 502; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginMarketCancel;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {requestId: null};
              r14 = r14[0];
              r11.requestId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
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

  // F32283 · ?anon_0_
  function make32283(env) {
    return H.capture(function fn32283() {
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
              if (r0 === r4) { block = 611; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 574; continue; }
              handler = 563;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeMarketOperation;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 141; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.operation;
            case 141:
              handler = 563;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 563;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 563;
              r5 = 1;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 535; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.pluginMarketEnabled;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {name: null, enabled: null};
              r15 = r14[0];
              r11.name = r15;
              r14 = r14[1];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 535:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 554:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 563:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 574:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 597; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 597:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 609:
              handler = -1;
              throw r0;
            case 611:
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

  // F32284 · ?anon_0_
  function make32284(env) {
    return H.capture(function fn32284() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 1068; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1031; continue; }
              handler = 1020;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r8 = 0;
              if (r8 === r7) { block = 901; continue; }
              r5 = 1;
              if (r5 === r7) { block = 265; continue; }
              if (r4 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r9 = r1[1];
              r7 = void 0;
              r9 = Reflect.apply(r9, r7, [r0]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 111:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 139:
              handler = 1020;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r7 = r1[2];
              r9 = r1[3];
              r7[5] = r0;
              r10 = r9.p;
              r12 = r10[0];
              r10 = r10[1];
              r11 = r10[10];
              r10 = void 0;
              r10 = Reflect.apply(r12, r10, [r11]);
              r10 = r10.normalizeCatalogPage;
              r1[1] = r10;
              r10 = r9[0];
              r9 = r10.unwrap;
              r7 = r7[5];
              r9 = Reflect.apply(r9, r10, [r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 237:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 256:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 265:
              handler = 1020;
              if (r3 === r5) { block = 892; continue; }
              if (r3 === r4) { block = 873; continue; }
              r7 = r1[2];
              r9 = [];
              r7[1] = r9;
              r9 = make36809(r7);
              r7[2] = r9;
              r7 = r7[0];
              r7 = r7.q;
              r16 = "";
              r9 = r16;
              if (!(typeof r7 === "string")) { block = 348; continue; }
              r7 = r1[2];
              r7 = r7[0];
              r10 = r7.q;
              r7 = r10.trim;
              r9 = Reflect.apply(r7, r10, []);
            case 348:
              handler = 1020;
              r7 = r1[2];
              r7[3] = r9;
              r11 = r7[2];
              r12 = r7[3];
              r10 = r12.slice;
              r9 = 100;
              r10 = Reflect.apply(r10, r12, [r8, r9]);
              r9 = "q";
              r17 = void 0;
              r9 = Reflect.apply(r11, r17, [r9, r10]);
              r11 = r7[2];
              r9 = r7[0];
              r10 = r9.category;
              r9 = "category";
              r9 = Reflect.apply(r11, r17, [r9, r10]);
              r11 = r7[2];
              r9 = r7[0];
              r10 = r9.sort;
              r9 = "sort";
              r9 = Reflect.apply(r11, r17, [r9, r10]);
              r11 = r7[2];
              r9 = r7[0];
              r10 = r9.dir;
              r9 = "dir";
              r9 = Reflect.apply(r11, r17, [r9, r10]);
              r11 = r7[2];
              r9 = r7[0];
              r10 = r9.source;
              r9 = "source";
              r9 = Reflect.apply(r11, r17, [r9, r10]);
              r7 = r7[0];
              r7 = r7.offset;
              if (!(typeof r7 === "number")) { block = 564; continue; }
              r7 = r1[2];
              r10 = r7[2];
              r12 = globalThis;
              r11 = H.globalValue("Math");
              r9 = r11.max;
              r13 = H.globalValue("Math");
              r12 = r13.trunc;
              r7 = r7[0];
              r7 = r7.offset;
              r7 = Reflect.apply(r12, r13, [r7]);
              r9 = Reflect.apply(r9, r11, [r8, r7]);
              r7 = "offset";
              r7 = Reflect.apply(r10, r17, [r7, r9]);
            case 564:
              handler = 1020;
              r7 = r1[2];
              r7 = r7[0];
              r7 = r7.limit;
              if (!(typeof r7 === "number")) { block = 633; continue; }
              r7 = r1[2];
              r10 = r7[2];
              r9 = globalThis;
              r11 = H.globalValue("Math");
              r9 = r11.trunc;
              r7 = r7[0];
              r7 = r7.limit;
              r9 = Reflect.apply(r9, r11, [r7]);
              r7 = "limit";
              r7 = Reflect.apply(r10, r17, [r7, r9]);
            case 633:
              handler = 1020;
              r7 = r1[2];
              r7 = r7[1];
              r7 = r7.length;
              r7 = r7 > r8;
              r8 = r16;
              if (!r7) { block = 704; continue; }
              r7 = r1[2];
              r10 = r7[1];
              r9 = r10.join;
              r7 = "&";
              r10 = Reflect.apply(r9, r10, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r7 = "?";
              r8 = Reflect.apply(r9, r7, [r10]);
            case 704:
              handler = 1020;
              r7 = r1[2];
              r11 = r1[3];
              r7[4] = r8;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r13 = r11.p;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r17, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r17, [r13]);
              r13 = r13.PATH;
              r14 = r13.pluginCatalog;
              r13 = r7[4];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r16, [r15, r14, r13]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, longRequest: true};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 873:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 892:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 901:
              handler = 1020;
              r5 = 1;
              if (r3 === r5) { block = 1011; continue; }
              if (r3 === r4) { block = 992; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 945; continue; }
              r9 = {};
            case 945:
              handler = 1020;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 992:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1011:
              handler = 1020;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1020:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1031:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1066; continue; }
              if (r3 === r4) { block = 1054; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1054:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1066:
              handler = -1;
              throw r0;
            case 1068:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32285 · ?anon_0_
  function make32285(env) {
    return H.capture(function fn32285() {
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
              if (r0 === r4) { block = 530; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 493; continue; }
              handler = 482;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[0];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 132:
              handler = 482;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[11];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.normalizeHostWeb;
              r1[0] = r9;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 482;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 454; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.hostWeb;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 454:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 473:
              handler = 482;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 482:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 493:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 528:
              handler = -1;
              throw r0;
            case 530:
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

  // F32286 · ?anon_0_
  function make32286(env) {
    return H.capture(function fn32286() {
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
              if (r0 === r4) { block = 540; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 503; continue; }
              handler = 492;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 264; continue; }
              r5 = 1;
              if (r5 === r7) { block = 171; continue; }
              if (r3 === r5) { block = 162; continue; }
              if (r3 === r4) { block = 143; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeRelayDiagnostics;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 162:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 171:
              handler = 492;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 264:
              handler = 492;
              r5 = 1;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 464; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.relayDiagnostics;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 464:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 483:
              handler = 492;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 492:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 503:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 526; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 526:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 538:
              handler = -1;
              throw r0;
            case 540:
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

  // F36809 · push
  function make36809(env) {
    return H.capture(function push(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg2;
      r0 = void 0;
      if (!(r8 === r0)) {
        r7 = "";
        if (!(r8 === r7)) {
          r1 = env;
          r6 = arg1;
          r3 = r1[1];
          r2 = r3.push;
          r1 = globalThis;
          r5 = H.globalValue("encodeURIComponent");
          r4 = H.globalValue("String");
          r4 = Reflect.apply(r4, r0, [r8]);
          r5 = Reflect.apply(r5, r0, [r4]);
          r1 = H.globalValue("HermesInternal");
          r4 = r1.concat;
          r1 = "=";
          r1 = Reflect.apply(r4, r7, [r6, r1, r5]);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  return make1784(void 0);
};
