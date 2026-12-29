// Metro 1785 · normalizeRelayAddressBook
module.exports = function(H) {
  // F1786
  function make1786(env) {
    return H.capture(function module1785(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make12352(scope);
      scope[9] = make12358(void 0);
      const fn_normalizeRelayAddressBook = make12359(scope);
      scope[10] = fn_normalizeRelayAddressBook;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MIN_PLUGIN_VERSION = void 0;
      exports.normalizePluginSelf = make12353(scope);
      exports.normalizePortCheck = make12361(void 0);
      exports.normalizeProbeResults = make12362(void 0);
      exports.normalizeRelayAddressBook = fn_normalizeRelayAddressBook;
      exports.normalizeRelayConfig = make12357(scope);
      exports.normalizeRelayDiagnostics = make12364(scope);
      exports.pluginRollbackNotice = make12354(scope);
      exports.pluginVersionDrift = make12356(scope);
      exports.pluginVersionTooOld = make12355(scope);
      exports.probeResultText = make12363(scope);
      exports.relayUrlProblem = make12360(scope);
      scope[3] = make12365(scope);
      const value2 = ["succeeded", "failed", "installed-not-swapped", "skipped", "rolled-back", "rolled-back-partial"];
      scope[4] = value2;
      const value3 = ["npm", "linked", "file", "workspace"];
      scope[5] = value3;
      scope[6] = make12366(void 0);
      exports.MIN_PLUGIN_VERSION = "";
      scope[7] = "";
      scope[8] = make12367(void 0);
      return void 0;
    }, env);
  }

  // F12352 · sourceT
  function make12352(env) {
    return H.capture(function sourceT(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      return get_translate(get_MESSAGES, "zh-Hans", arg1, arg2);
    }, env);
  }

  // F12353 · normalizePluginSelf
  function make12353(env) {
    return H.capture(function normalizePluginSelf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 993; continue; }
            if (!(typeof r6 === "object")) { block = 993; continue; }
            r13 = env;
            r5 = r6.source;
            if (!(typeof r5 === "string")) { block = 55; continue; }
            r8 = r13[5];
            r7 = r8.includes;
            r5 = r6.source;
            r5 = Reflect.apply(r7, r8, [r5]);
            if (r5) { block = 79; continue; }
          case 55:
            r5 = r6.source;
            r7 = null;
            if (!(typeof r5 === "string")) { block = 84; continue; }
            r5 = r6.source;
            r7 = null;
            block = 84; continue;
          case 79:
            r7 = r6.source;
          case 84:
            r5 = r6.lastApply;
            r9 = null;
            if (!r5) { block = 117; continue; }
            r5 = r6.lastApply;
            r9 = null;
            if (!(typeof r5 === "object")) { block = 117; continue; }
            r9 = r6.lastApply;
          case 117:
            r12 = null;
            if (!r9) { block = 155; continue; }
            r5 = r9.failure;
            r12 = null;
            if (!r5) { block = 155; continue; }
            r5 = r9.failure;
            r12 = null;
            if (!(typeof r5 === "object")) { block = 155; continue; }
            r12 = r9.failure;
          case 155:
            r5 = {supported: null, runningVersion: null, installedVersion: null, source: null, appliedAt: null, lastApply: null, shellChanged: null, autoUpdate: null, autoIntervalMs: null, firstInstallPendingRestart: null};
            r8 = r6.supported;
            r3 = true;
            r4 = r8 === r3;
            r5.supported = r4;
            r10 = r13[6];
            r14 = r6.runningVersion;
            if (typeof r10 === "function") { block = 209; continue; }
            r17 = "Trying to call a non-function";
            r8 = H.invalid(r17);
          case 209:
            r8 = null;
            if (!(typeof r14 === "string")) { block = 252; continue; }
            r11 = r14.trim;
            r15 = Reflect.apply(r11, r14, []);
            r11 = null;
            if (!r15) { block = 249; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r11 = Reflect.apply(r14, r15, [r1, r0]);
          case 249:
            r8 = r11;
          case 252:
            r5.runningVersion = r8;
            r14 = r6.installedVersion;
            if (typeof r10 === "function") { block = 280; continue; }
            r17 = "Trying to call a non-function";
            r8 = H.invalid(r17);
          case 280:
            r8 = null;
            if (!(typeof r14 === "string")) { block = 323; continue; }
            r11 = r14.trim;
            r15 = Reflect.apply(r11, r14, []);
            r11 = null;
            if (!r15) { block = 320; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r11 = Reflect.apply(r14, r15, [r1, r0]);
          case 320:
            r8 = r11;
          case 323:
            r5.installedVersion = r8;
            r5.source = r7;
            r11 = r6.appliedAt;
            if (typeof r10 === "function") { block = 355; continue; }
            r17 = "Trying to call a non-function";
            r7 = H.invalid(r17);
          case 355:
            r7 = null;
            if (!(typeof r11 === "string")) { block = 398; continue; }
            r8 = r11.trim;
            r14 = Reflect.apply(r8, r11, []);
            r8 = null;
            if (!r14) { block = 395; continue; }
            r11 = r14.slice;
            r0 = 64;
            r1 = 0;
            r8 = Reflect.apply(r11, r14, [r1, r0]);
          case 395:
            r7 = r8;
          case 398:
            r5.appliedAt = r7;
            r7 = null;
            if (!r9) { block = 890; continue; }
            r8 = {installed: null, skipped: null, state: null, beforeVersion: null, installedVersion: null, swapped: null, retryable: null, rolledBack: null, runningAfterRollback: null, failure: null};
            r11 = r9.installed;
            r4 = r11 === r3;
            r8.installed = r4;
            r11 = r9.skipped;
            r4 = r11 === r3;
            r8.skipped = r4;
            r14 = r9.state;
            r11 = null;
            if (!(typeof r14 === "string")) { block = 492; continue; }
            r15 = r13[4];
            r14 = r15.includes;
            r13 = r9.state;
            r13 = Reflect.apply(r14, r15, [r13]);
            r11 = null;
            if (!r13) { block = 492; continue; }
            r11 = r9.state;
          case 492:
            r8.state = r11;
            r14 = r9.beforeVersion;
            if (typeof r10 === "function") { block = 520; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 520:
            r11 = null;
            if (!(typeof r14 === "string")) { block = 563; continue; }
            r13 = r14.trim;
            r15 = Reflect.apply(r13, r14, []);
            r13 = null;
            if (!r15) { block = 560; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r13 = Reflect.apply(r14, r15, [r1, r0]);
          case 560:
            r11 = r13;
          case 563:
            r8.beforeVersion = r11;
            r14 = r9.installedVersion;
            if (typeof r10 === "function") { block = 591; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 591:
            r11 = null;
            if (!(typeof r14 === "string")) { block = 634; continue; }
            r13 = r14.trim;
            r15 = Reflect.apply(r13, r14, []);
            r13 = null;
            if (!r15) { block = 631; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r13 = Reflect.apply(r14, r15, [r1, r0]);
          case 631:
            r11 = r13;
          case 634:
            r8.installedVersion = r11;
            r11 = r9.swapped;
            r4 = r11 === r3;
            r8.swapped = r4;
            r11 = r9.retryable;
            r4 = r11 === r3;
            r8.retryable = r4;
            r11 = r9.rolledBack;
            r4 = r11 === r3;
            r8.rolledBack = r4;
            r13 = r9.runningAfterRollback;
            if (typeof r10 === "function") { block = 704; continue; }
            r17 = "Trying to call a non-function";
            r9 = H.invalid(r17);
          case 704:
            r9 = null;
            if (!(typeof r13 === "string")) { block = 747; continue; }
            r11 = r13.trim;
            r14 = Reflect.apply(r11, r13, []);
            r11 = null;
            if (!r14) { block = 744; continue; }
            r13 = r14.slice;
            r0 = 64;
            r1 = 0;
            r11 = Reflect.apply(r13, r14, [r1, r0]);
          case 744:
            r9 = r11;
          case 747:
            r8.runningAfterRollback = r9;
            r9 = null;
            if (!r12) { block = 883; continue; }
            r13 = r12.code;
            if (typeof r10 === "function") { block = 782; continue; }
            r17 = "Trying to call a non-function";
            r10 = H.invalid(r17);
          case 782:
            r11 = null;
            if (!(typeof r13 === "string")) { block = 825; continue; }
            r10 = r13.trim;
            r14 = Reflect.apply(r10, r13, []);
            r10 = null;
            if (!r14) { block = 822; continue; }
            r13 = r14.slice;
            r0 = 64;
            r1 = 0;
            r10 = Reflect.apply(r13, r14, [r1, r0]);
          case 822:
            r11 = r10;
          case 825:
            r10 = {code: null, message: null};
            r10.code = r11;
            r13 = r12.message;
            r11 = "";
            if (!(typeof r13 === "string")) { block = 876; continue; }
            r13 = r12.message;
            r12 = r13.slice;
            r0 = 500;
            r1 = 0;
            r11 = Reflect.apply(r12, r13, [r1, r0]);
          case 876:
            r10.message = r11;
            r9 = r10;
          case 883:
            r8.failure = r9;
            r7 = r8;
          case 890:
            r5.lastApply = r7;
            r7 = r6.shellChanged;
            r4 = r7 === r3;
            r5.shellChanged = r4;
            r7 = r6.autoUpdate;
            r4 = r7 === r3;
            r5.autoUpdate = r4;
            r8 = r6.autoIntervalMs;
            r7 = null;
            if (!(typeof r8 === "number")) { block = 973; continue; }
            r8 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r8 = r6.autoIntervalMs;
            r8 = Reflect.apply(r9, r10, [r8]);
            r7 = null;
            if (!r8) { block = 973; continue; }
            r7 = r6.autoIntervalMs;
          case 973:
            r5.autoIntervalMs = r7;
            r6 = r6.firstInstallPendingRestart;
            r3 = r6 === r3;
            r5.firstInstallPendingRestart = r3;
            return r5;
          case 993:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F12354 · pluginRollbackNotice
  function make12354(env) {
    return H.capture(function pluginRollbackNotice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        r1 = r2.rolledBack;
        r0 = true;
        if (!(!(r1 === r0))) {
          r1 = env;
          r2 = r2.runningAfterRollback;
          r3 = r1[3];
          if (!(typeof r3 === "function")) {
            r6 = "Trying to call a non-function";
            r3 = H.invalid(r6);
          }
          r4 = arg2;
          r0 = null;
          if (!(!(r4 == r0))) {
            r4 = r1[2];
          }
          r0 = void 0;
          if (!(r2)) {
            r1 = "devices.plugin.rollbackFailed";
            r1 = Reflect.apply(r4, r0, [r1]);
          } else {
            r3 = {version: null};
            r3.version = r2;
            r2 = "devices.plugin.rollbackOk";
            r1 = Reflect.apply(r4, r0, [r2, r3]);
          }
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12355 · pluginVersionTooOld
  function make12355(env) {
    return H.capture(function pluginVersionTooOld(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[1];
            r5 = void 0;
            if (!(r12 === r5)) { block = 16; continue; }
            r7 = env;
            r12 = r7[7];
          case 16:
            r7 = null;
            if (!r12) { block = 136; continue; }
            r11 = new RegExp("^(\\d+)\\.(\\d+)\\.(\\d+)", "");
            r9 = r11.exec;
            r10 = globalThis;
            r8 = H.globalValue("String");
            r12 = Reflect.apply(r8, r5, [r12]);
            r8 = r12.trim;
            r8 = Reflect.apply(r8, r12, []);
            r9 = Reflect.apply(r9, r11, [r8]);
            r7 = null;
            if (!r9) { block = 136; continue; }
            r11 = H.globalValue("Number");
            r8 = r9[1];
            r11 = Reflect.apply(r11, r5, [r8]);
            r8 = [];
            r8[0] = r11;
            r12 = H.globalValue("Number");
            r11 = r9[2];
            r11 = Reflect.apply(r12, r5, [r11]);
            r8[1] = r11;
            r10 = H.globalValue("Number");
            r9 = r9[3];
            r9 = Reflect.apply(r10, r5, [r9]);
            r8[2] = r9;
            r7 = r8;
          case 136:
            r13 = arg1;
            r8 = null;
            if (!r13) { block = 259; continue; }
            r12 = new RegExp("^(\\d+)\\.(\\d+)\\.(\\d+)", "");
            r10 = r12.exec;
            r11 = globalThis;
            r9 = H.globalValue("String");
            r13 = Reflect.apply(r9, r5, [r13]);
            r9 = r13.trim;
            r9 = Reflect.apply(r9, r13, []);
            r10 = Reflect.apply(r10, r12, [r9]);
            r8 = null;
            if (!r10) { block = 259; continue; }
            r12 = H.globalValue("Number");
            r9 = r10[1];
            r12 = Reflect.apply(r12, r5, [r9]);
            r9 = [];
            r9[0] = r12;
            r13 = H.globalValue("Number");
            r12 = r10[2];
            r12 = Reflect.apply(r13, r5, [r12]);
            r9[1] = r12;
            r11 = H.globalValue("Number");
            r10 = r10[3];
            r10 = Reflect.apply(r11, r5, [r10]);
            r9[2] = r10;
            r8 = r9;
          case 259:
            if (!r7) { block = 273; continue; }
            r2 = 1;
            r3 = 3;
            r0 = 0;
            if (r8) { block = 277; continue; }
          case 273:
            r5 = false;
            return r5;
          case 277:
            r10 = r8[r0];
            r9 = r7[r0];
            r1 = r0;
            if (!(r10 === r9)) { block = 304; continue; }
            r0 = r1 + r2;
            if (r0 < r3) { block = 277; continue; }
            r5 = false;
            return r5;
          case 304:
            r8 = r8[r1];
            r7 = r7[r1];
            r5 = r8 < r7;
            return r5;
        }
      }
    }, env);
  }

  // F12356 · pluginVersionDrift
  function make12356(env) {
    return H.capture(function pluginVersionDrift(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      if (r1) {
        r4 = arg2;
        if (r4) {
          if (!(r1 === r4)) {
            r2 = env;
            r3 = r2[3];
            if (!(typeof r3 === "function")) {
              r6 = "Trying to call a non-function";
              r3 = H.invalid(r6);
            }
            r3 = arg3;
            r0 = null;
            if (!(!(r3 == r0))) {
              r3 = r2[2];
            }
            r2 = {disk: null, running: null};
            r2.disk = r4;
            r2.running = r1;
            r1 = "devices.plugin.versionDrift";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1, r2]);
            return r1;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12357 · normalizeRelayConfig
  function make12357(env) {
    return H.capture(function normalizeRelayConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
            r3 = r4.lanPort;
            r6 = 0;
            if (!(typeof r3 === "number")) { block = 68; continue; }
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isInteger;
            r3 = r4.lanPort;
            r3 = Reflect.apply(r5, r7, [r3]);
            r6 = 0;
            if (!r3) { block = 68; continue; }
            r6 = r4.lanPort;
          case 68:
            r3 = {enabled: null, relayUrl: null, name: null, lanEnabled: null, lanPort: null, pairingPolicy: null, preferredLanAddress: null, manualLanUrl: null, manualIpv6Url: null, registerSecretSet: null};
            r5 = r4.enabled;
            r1 = true;
            r2 = r5 === r1;
            r3.enabled = r2;
            r8 = r4.relayUrl;
            r5 = "";
            r7 = r5;
            if (!(typeof r8 === "string")) { block = 120; continue; }
            r7 = r4.relayUrl;
          case 120:
            r3.relayUrl = r7;
            r7 = r4.name;
            r8 = r5;
            if (!(typeof r7 === "string")) { block = 145; continue; }
            r8 = r4.name;
          case 145:
            r7 = env;
            r3.name = r8;
            r7 = r7[8];
            r8 = r4.lanEnabled;
            if (typeof r7 === "function") { block = 180; continue; }
            r9 = "Trying to call a non-function";
            r7 = H.invalid(r9);
          case 180:
            r7 = true;
            if (!(typeof r8 === "boolean")) { block = 193; continue; }
            r7 = r8;
          case 193:
            r3.lanEnabled = r7;
            r3.lanPort = r6;
            r8 = r4.pairingPolicy;
            r6 = "code";
            r7 = "deny";
            if (!(r8 === r7)) { block = 224; continue; }
            r6 = r7;
          case 224:
            r3.pairingPolicy = r6;
            r7 = r4.preferredLanAddress;
            r6 = r5;
            if (!(typeof r7 === "string")) { block = 251; continue; }
            r6 = r4.preferredLanAddress;
          case 251:
            r3.preferredLanAddress = r6;
            r7 = r4.manualLanUrl;
            r6 = r5;
            if (!(typeof r7 === "string")) { block = 278; continue; }
            r6 = r4.manualLanUrl;
          case 278:
            r3.manualLanUrl = r6;
            r6 = r4.manualIpv6Url;
            if (!(typeof r6 === "string")) { block = 302; continue; }
            r5 = r4.manualIpv6Url;
          case 302:
            r3.manualIpv6Url = r5;
            r4 = r4.registerSecretSet;
            r1 = r4 === r1;
            r3.registerSecretSet = r1;
            return r3;
        }
      }
    }, env);
  }

  // F12358 · candidateList
  function make12358(env) {
    return H.capture(function candidateList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 38; continue; }
              return r0;
            case 38:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 48:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 282; continue; }
              handler = 275;
              r7 = r8;
              if (!r8) { block = 270; continue; }
              r8 = r7;
              if (!(typeof r8 === "object")) { block = 270; continue; }
              r8 = r7;
              r6 = r8;
              r8 = r8.url;
              r10 = r1;
              if (!(typeof r8 === "string")) { block = 124; continue; }
              r8 = r6;
              r9 = r8.url;
              r8 = r9.trim;
              r10 = Reflect.apply(r8, r9, []);
            case 124:
              handler = 275;
              r5 = r10;
              r9 = new RegExp("^https?:\\/\\/", "i");
              r8 = r9.test;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (r8) { block = 156; continue; }
              block = 48; continue;
            case 156:
              handler = 275;
              r9 = r0.push;
              r8 = r6;
              r8 = r8.address;
              r10 = r1;
              if (!(typeof r8 === "string")) { block = 190; continue; }
              r8 = r6;
              r10 = r8.address;
            case 190:
              handler = 275;
              r8 = {address: null, url: null};
              r8.address = r10;
              r10 = r5;
              r8.url = r10;
              r10 = r6;
              r10 = r10.interface;
              if (typeof r10 === "string") { block = 228; continue; }
              r10 = {};
              block = 250; continue;
            case 228:
              handler = 275;
              r11 = {interface: null};
              r12 = r6;
              r12 = r12.interface;
              r11.interface = r12;
              r10 = r11;
            case 250:
              handler = 275;
              r14 = r8;
              r13 = r10;
              r10 = H.spread(r14, r13);
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 48; continue;
            case 270:
              handler = 275;
              block = 48; continue;
            case 275:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 282:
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

  // F12359 · normalizeRelayAddressBook
  function make12359(env) {
    return H.capture(function normalizeRelayAddressBook(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
            r2 = r4.port;
            r3 = 0;
            if (!(typeof r2 === "number")) { block = 65; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isInteger;
            r2 = r4.port;
            r2 = Reflect.apply(r5, r6, [r2]);
            r3 = 0;
            if (!r2) { block = 65; continue; }
            r3 = r4.port;
          case 65:
            r2 = {port: null, preferred: null, adjusted: null, lan: null, ipv6: null, manual: null};
            r2.port = r3;
            r5 = r4.preferred;
            r3 = "";
            r6 = r3;
            if (!(typeof r5 === "string")) { block = 106; continue; }
            r6 = r4.preferred;
          case 106:
            r5 = env;
            r2.preferred = r6;
            r6 = r4.adjusted;
            r1 = true;
            r1 = r6 === r1;
            r2.adjusted = r1;
            r6 = r5[9];
            r5 = r4.lan;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r2.lan = r5;
            r5 = r4.ipv6;
            r5 = Reflect.apply(r6, r1, [r5]);
            r2.ipv6 = r5;
            r5 = r4.manual;
            if (!(typeof r5 === "string")) { block = 185; continue; }
            r3 = r4.manual;
          case 185:
            r2.manual = r3;
            return r2;
        }
      }
    }, env);
  }

  // F12360 · relayUrlProblem
  function make12360(env) {
    return H.capture(function relayUrlProblem(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = arg2;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = r2[2];
      }
      r4 = arg1;
      r5 = "";
      if (!(!(typeof r4 === "string"))) {
        r2 = r4.trim;
        r5 = Reflect.apply(r2, r4, []);
      }
      if (!(r5)) {
        return r1;
      }
      r4 = new RegExp("^https?:\\/\\/[^\\s]+$", "i");
      r2 = r4.test;
      r2 = Reflect.apply(r2, r4, [r5]);
      if (!(r2)) {
        r2 = "devices.plugin.relayUrlProblem";
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F12361 · normalizePortCheck
  function make12361(env) {
    return H.capture(function normalizePortCheck(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r3 = r5.port;
            r4 = null;
            if (!(typeof r3 === "number")) { block = 65; continue; }
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isInteger;
            r3 = r5.port;
            r3 = Reflect.apply(r6, r7, [r3]);
            r4 = null;
            if (!r3) { block = 65; continue; }
            r4 = r5.port;
          case 65:
            r3 = {port: null, available: null, ours: null, listening: null, currentPort: null, reason: null};
            r3.port = r4;
            r4 = r5.available;
            r1 = true;
            r2 = r4 === r1;
            r3.available = r2;
            r4 = r5.ours;
            r2 = r4 === r1;
            r3.ours = r2;
            r4 = r5.listening;
            r1 = r4 === r1;
            r3.listening = r1;
            r6 = r5.currentPort;
            r4 = null;
            if (!(typeof r6 === "number")) { block = 175; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isInteger;
            r6 = r5.currentPort;
            r6 = Reflect.apply(r7, r8, [r6]);
            r4 = null;
            if (!r6) { block = 175; continue; }
            r4 = r5.currentPort;
          case 175:
            r3.currentPort = r4;
            r6 = r5.reason;
            r4 = null;
            if (!(typeof r6 === "string")) { block = 209; continue; }
            r6 = r5.reason;
            r4 = null;
            if (!r6) { block = 209; continue; }
            r4 = r5.reason;
          case 209:
            r3.reason = r4;
            return r3;
        }
      }
    }, env);
  }

  // F12362 · normalizeProbeResults
  function make12362(env) {
    return H.capture(function normalizeProbeResults(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r7 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 38; continue; }
              return r0;
            case 38:
              handler = -1;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = 0;
              r1 = "";
            case 50:
              handler = -1;
              r11 = r5;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r7) { block = 254; continue; }
              handler = 247;
              r10 = r11;
              if (!r11) { block = 242; continue; }
              r11 = r10;
              if (!(typeof r11 === "object")) { block = 242; continue; }
              r11 = r10;
              r9 = r11;
              r12 = r11.url;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 126; continue; }
              r12 = r9;
              r13 = r12.url;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 126:
              handler = 247;
              r8 = r11;
              if (r11) { block = 134; continue; }
              block = 50; continue;
            case 134:
              handler = 247;
              r12 = r0.push;
              r11 = {url: null, ms: null};
              r13 = r8;
              r11.url = r13;
              r13 = r9;
              r14 = r13.ms;
              r13 = null;
              if (!(typeof r14 === "number")) { block = 228; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r9;
              r14 = r14.ms;
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = null;
              if (!r14) { block = 228; continue; }
              r14 = r9;
              r14 = r14.ms;
              r14 = r14 >= r4;
              r13 = null;
              if (!r14) { block = 228; continue; }
              r14 = r9;
              r13 = r14.ms;
            case 228:
              handler = 247;
              r11.ms = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 50; continue;
            case 242:
              handler = 247;
              block = 50; continue;
            case 247:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 254:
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

  // F12363 · probeResultText
  function make12363(env) {
    return H.capture(function probeResultText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = r2.ms;
      r0 = null;
      if (!(r1 === r0)) {
        r1 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.round;
        r2 = r2.ms;
        r4 = Reflect.apply(r3, r4, [r2]);
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = " ms";
        r1 = "";
        r1 = Reflect.apply(r3, r1, [r4, r2]);
      } else {
        r2 = env;
        r3 = r2[3];
        if (!(typeof r3 === "function")) {
          r6 = "Trying to call a non-function";
          r3 = H.invalid(r6);
        }
        r3 = arg2;
        if (!(!(r3 == r0))) {
          r3 = r2[2];
        }
        r2 = "devices.plugin.probeUnreachable";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F12364 · normalizeRelayDiagnostics
  function make12364(env) {
    return H.capture(function normalizeRelayDiagnostics(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r13 = void 0;
              r10 = void 0;
              r8 = void 0;
              if (!r2) { block = 20; continue; }
              if (typeof r2 === "object") { block = 22; continue; }
            case 20:
              handler = -1;
              r2 = {};
            case 22:
              handler = -1;
              r0 = r2.faults;
              if (!r0) { block = 45; continue; }
              r0 = r2.faults;
              if (typeof r0 === "object") { block = 49; continue; }
            case 45:
              handler = -1;
              r16 = {};
              block = 55; continue;
            case 49:
              handler = -1;
              r16 = r2.faults;
            case 55:
              handler = -1;
              r1 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r0 = r16.faults;
              r0 = Reflect.apply(r3, r4, [r0]);
              if (r0) { block = 88; continue; }
              r3 = [];
              block = 94; continue;
            case 88:
              handler = -1;
              r3 = r16.faults;
            case 94:
              handler = -1;
              r0 = [];
              r7 = r3;
              r5 = H.begin(r7);
              r9 = true;
              r6 = "";
              r3 = "unknown";
              r4 = 0;
            case 116:
              handler = -1;
              r11 = r7;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r13) { block = 331; continue; }
              handler = 324;
              r10 = r11;
              if (!r11) { block = 319; continue; }
              r11 = r10;
              if (!(typeof r11 === "object")) { block = 319; continue; }
              r11 = r10;
              r8 = r11;
              r12 = r0.push;
              r11 = r11.at;
              r14 = 0;
              if (!(typeof r11 === "number")) { block = 216; continue; }
              r17 = H.globalValue("Number");
              r15 = r17.isFinite;
              r11 = r8;
              r11 = r11.at;
              r11 = Reflect.apply(r15, r17, [r11]);
              r14 = 0;
              if (!r11) { block = 216; continue; }
              r11 = r8;
              r14 = r11.at;
            case 216:
              handler = 324;
              r11 = {at: null, kind: null, message: null, fatal: null};
              r11.at = r14;
              r14 = r8;
              r15 = r14.kind;
              r14 = r3;
              if (!(typeof r15 === "string")) { block = 257; continue; }
              r15 = r8;
              r14 = r15.kind;
            case 257:
              handler = 324;
              r11.kind = r14;
              r14 = r8;
              r15 = r14.message;
              r14 = r6;
              if (!(typeof r15 === "string")) { block = 288; continue; }
              r15 = r8;
              r14 = r15.message;
            case 288:
              handler = 324;
              r11.message = r14;
              r14 = r8;
              r14 = r14.fatal;
              r14 = r14 === r9;
              r11.fatal = r14;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 116; continue;
            case 319:
              handler = 324;
              block = 116; continue;
            case 324:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 331:
              handler = -1;
              r3 = r16.stats;
              r12 = null;
              if (!r3) { block = 364; continue; }
              r3 = r16.stats;
              r12 = null;
              if (!(typeof r3 === "object")) { block = 364; continue; }
              r12 = r16.stats;
            case 364:
              handler = -1;
              r3 = r2.port;
              if (!r3) { block = 385; continue; }
              r3 = r2.port;
              if (typeof r3 === "object") { block = 389; continue; }
            case 385:
              handler = -1;
              r10 = {};
              block = 394; continue;
            case 389:
              handler = -1;
              r10 = r2.port;
            case 394:
              handler = -1;
              r3 = r2.tunnel;
              r14 = null;
              if (!r3) { block = 427; continue; }
              r3 = r2.tunnel;
              r14 = null;
              if (!(typeof r3 === "object")) { block = 427; continue; }
              r14 = r2.tunnel;
            case 427:
              handler = -1;
              r3 = r2.host;
              if (!r3) { block = 450; continue; }
              r3 = r2.host;
              if (typeof r3 === "object") { block = 454; continue; }
            case 450:
              handler = -1;
              r11 = {};
              block = 460; continue;
            case 454:
              handler = -1;
              r11 = r2.host;
            case 460:
              handler = -1;
              r3 = r2.sidecar;
              if (!r3) { block = 483; continue; }
              r3 = r2.sidecar;
              if (typeof r3 === "object") { block = 487; continue; }
            case 483:
              handler = -1;
              r7 = {};
              block = 493; continue;
            case 487:
              handler = -1;
              r7 = r2.sidecar;
            case 493:
              handler = -1;
              r3 = r2.mirror;
              if (!r3) { block = 516; continue; }
              r3 = r2.mirror;
              if (typeof r3 === "object") { block = 520; continue; }
            case 516:
              handler = -1;
              r3 = {};
              block = 526; continue;
            case 520:
              handler = -1;
              r3 = r2.mirror;
            case 526:
              handler = -1;
              r8 = r2.relay;
              if (!r8) { block = 549; continue; }
              r8 = r2.relay;
              if (typeof r8 === "object") { block = 553; continue; }
            case 549:
              handler = -1;
              r8 = {};
              block = 559; continue;
            case 553:
              handler = -1;
              r8 = r2.relay;
            case 559:
              handler = -1;
              r15 = {installed: null, faults: null, total: null, stats: null};
              r17 = r16.installed;
              r17 = r17 === r9;
              r15.installed = r17;
              r15.faults = r0;
              r17 = r16.total;
              if (!(typeof r17 === "number")) { block = 625; continue; }
              r19 = H.globalValue("Number");
              r18 = r19.isInteger;
              r17 = r16.total;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 632; continue; }
            case 625:
              handler = -1;
              r0 = r0.length;
              block = 637; continue;
            case 632:
              handler = -1;
              r0 = r16.total;
            case 637:
              handler = -1;
              r15.total = r0;
              r16 = null;
              if (!r12) { block = 749; continue; }
              r0 = r12.total;
              r17 = 0;
              if (!(typeof r0 === "number")) { block = 666; continue; }
              r17 = r12.total;
            case 666:
              handler = -1;
              r0 = {total: null, consecutive: null, lastAt: null, fatal: null};
              r0.total = r17;
              r18 = r12.consecutive;
              r17 = 0;
              if (!(typeof r18 === "number")) { block = 702; continue; }
              r17 = r12.consecutive;
            case 702:
              handler = -1;
              r0.consecutive = r17;
              r18 = r12.lastAt;
              r17 = 0;
              if (!(typeof r18 === "number")) { block = 728; continue; }
              r17 = r12.lastAt;
            case 728:
              handler = -1;
              r0.lastAt = r17;
              r12 = r12.fatal;
              r12 = r12 === r9;
              r0.fatal = r12;
              r16 = r0;
            case 749:
              handler = -1;
              r12 = env;
              r0 = {faults: null, addresses: null, port: null, tunnel: null, host: null, relay: null, sidecar: null, mirror: null};
              r15.stats = r16;
              r0.faults = r15;
              r12 = r12[10];
              r2 = r2.addresses;
              r2 = Reflect.apply(r12, r13, [r2]);
              r0.addresses = r2;
              r2 = r10.requested;
              r12 = null;
              if (!(typeof r2 === "number")) { block = 835; continue; }
              r15 = H.globalValue("Number");
              r13 = r15.isInteger;
              r2 = r10.requested;
              r2 = Reflect.apply(r13, r15, [r2]);
              r12 = null;
              if (!r2) { block = 835; continue; }
              r12 = r10.requested;
            case 835:
              handler = -1;
              r2 = {requested: null, inUse: null, adjusted: null};
              r2.requested = r12;
              r13 = r10.inUse;
              r12 = null;
              if (!(typeof r13 === "number")) { block = 899; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isInteger;
              r13 = r10.inUse;
              r13 = Reflect.apply(r15, r16, [r13]);
              r12 = null;
              if (!r13) { block = 899; continue; }
              r12 = r10.inUse;
            case 899:
              handler = -1;
              r2.inUse = r12;
              r10 = r10.adjusted;
              r10 = r10 === r9;
              r2.adjusted = r10;
              r0.port = r2;
              r2 = null;
              if (!r14) { block = 1032; continue; }
              r10 = r14.state;
              r12 = "off";
              if (!(typeof r10 === "string")) { block = 948; continue; }
              r12 = r14.state;
            case 948:
              handler = -1;
              r10 = {state: null, error: null};
              r10.state = r12;
              r13 = r14.error;
              r12 = null;
              if (!(typeof r13 === "string")) { block = 978; continue; }
              r12 = r14.error;
            case 978:
              handler = -1;
              r10.error = r12;
              r12 = r14.admissionHint;
              if (typeof r12 === "string") { block = 1000; continue; }
              r12 = {};
              block = 1019; continue;
            case 1000:
              handler = -1;
              r13 = {admissionHint: null};
              r14 = r14.admissionHint;
              r13.admissionHint = r14;
              r12 = r13;
            case 1019:
              handler = -1;
              r21 = r10;
              r20 = r12;
              r12 = H.spread(r21, r20);
              r2 = r10;
            case 1032:
              handler = -1;
              r0.tunnel = r2;
              r2 = r11.plugin;
              r10 = r6;
              if (!(typeof r2 === "string")) { block = 1059; continue; }
              r10 = r11.plugin;
            case 1059:
              handler = -1;
              r2 = {plugin: null, platform: null, arch: null, osVersion: null, webPort: null};
              r2.plugin = r10;
              r12 = r11.platform;
              r10 = r6;
              if (!(typeof r12 === "string")) { block = 1096; continue; }
              r10 = r11.platform;
            case 1096:
              handler = -1;
              r2.platform = r10;
              r12 = r11.arch;
              r10 = r6;
              if (!(typeof r12 === "string")) { block = 1123; continue; }
              r10 = r11.arch;
            case 1123:
              handler = -1;
              r2.arch = r10;
              r12 = r11.osVersion;
              r10 = r6;
              if (!(typeof r12 === "string")) { block = 1150; continue; }
              r10 = r11.osVersion;
            case 1150:
              handler = -1;
              r2.osVersion = r10;
              r12 = r11.webPort;
              r10 = null;
              if (!(typeof r12 === "number")) { block = 1219; continue; }
              r14 = H.globalValue("Number");
              r13 = r14.isInteger;
              r12 = r11.webPort;
              r12 = Reflect.apply(r13, r14, [r12]);
              r10 = null;
              if (!r12) { block = 1219; continue; }
              r12 = r11.webPort;
              r12 = r12 > r4;
              r10 = null;
              if (!r12) { block = 1219; continue; }
              r10 = r11.webPort;
            case 1219:
              handler = -1;
              r2.webPort = r10;
              r0.host = r2;
              r2 = {enabled: null};
              r8 = r8.enabled;
              r8 = r8 === r9;
              r2.enabled = r8;
              r0.relay = r2;
              r2 = r7.state;
              if (!(typeof r2 === "string")) { block = 1268; continue; }
              r6 = r7.state;
            case 1268:
              handler = -1;
              r2 = {state: null, restarts: null, restartedAt: null, restartError: null};
              r2.state = r6;
              r8 = r7.restarts;
              r6 = 0;
              if (!(typeof r8 === "number")) { block = 1331; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r7.restarts;
              r8 = Reflect.apply(r9, r10, [r8]);
              r6 = 0;
              if (!r8) { block = 1331; continue; }
              r6 = r7.restarts;
            case 1331:
              handler = -1;
              r2.restarts = r6;
              r8 = r7.restartedAt;
              r6 = 0;
              if (!(typeof r8 === "number")) { block = 1384; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r7.restartedAt;
              r8 = Reflect.apply(r9, r10, [r8]);
              r6 = 0;
              if (!r8) { block = 1384; continue; }
              r6 = r7.restartedAt;
            case 1384:
              handler = -1;
              r2.restartedAt = r6;
              r8 = r7.restartError;
              r6 = null;
              if (!(typeof r8 === "string")) { block = 1421; continue; }
              r8 = r7.restartError;
              r6 = null;
              if (!r8) { block = 1421; continue; }
              r6 = r7.restartError;
            case 1421:
              handler = -1;
              r2.restartError = r6;
              r0.sidecar = r2;
              r6 = r3.pushedAt;
              r2 = 0;
              if (!(typeof r6 === "number")) { block = 1478; continue; }
              r7 = H.globalValue("Number");
              r6 = r7.isFinite;
              r1 = r3.pushedAt;
              r1 = Reflect.apply(r6, r7, [r1]);
              r2 = 0;
              if (!r1) { block = 1478; continue; }
              r2 = r3.pushedAt;
            case 1478:
              handler = -1;
              r1 = {pushedAt: null, ok: null, error: null};
              r1.pushedAt = r2;
              r4 = r3.ok;
              r2 = null;
              if (!(typeof r4 === "boolean")) { block = 1512; continue; }
              r2 = r3.ok;
            case 1512:
              handler = -1;
              r1.ok = r2;
              r4 = r3.error;
              r2 = null;
              if (!(typeof r4 === "string")) { block = 1546; continue; }
              r4 = r3.error;
              r2 = null;
              if (!r4) { block = 1546; continue; }
              r2 = r3.error;
            case 1546:
              handler = -1;
              r1.error = r2;
              r0.mirror = r1;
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

  // F12365 · picker
  function make12365(env) {
    return H.capture(function picker(arg1) {
    }, env);
  }

  // F12366 · textOrNull
  function make12366(env) {
    return H.capture(function textOrNull(arg1) {
    }, env);
  }

  // F12367 · bool
  function make12367(env) {
    return H.capture(function bool(arg1, arg2) {
    }, env);
  }

  return make1786(void 0);
};
