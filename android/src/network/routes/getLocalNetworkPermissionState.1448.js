// Metro 1448 · getLocalNetworkPermissionState
module.exports = function(H) {
  // F1449
  function make1449(env) {
    return H.capture(function module1448(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make10125(scope);
      scope[5] = make10126(scope);
      scope[6] = make10127(scope);
      scope[7] = make10128(scope);
      scope[8] = make10129(scope);
      const fn_getLocalNetworkPermissionState = make10130(scope);
      scope[9] = fn_getLocalNetworkPermissionState;
      scope[10] = make10131(scope);
      const fn_requestLocalNetworkPermission = make10132(scope);
      scope[12] = fn_requestLocalNetworkPermission;
      scope[13] = make10133(scope);
      scope[14] = make10135(scope);
      scope[15] = make10137(scope);
      const fn_localNetworkEvidenceNow = make10138(void 0);
      scope[23] = fn_localNetworkEvidenceNow;
      scope[25] = make10141(scope);
      scope[28] = make10144(scope);
      scope[29] = make10148(scope);
      scope[30] = make10149(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dismissLanPermissionBlocked = make10147(scope);
      exports.ensureLocalNetworkPermission = make10134(scope);
      exports.getLocalNetworkPermissionState = fn_getLocalNetworkPermissionState;
      exports.lanPermissionBlocked = make10145(scope);
      exports.localNetworkAccessEvidence = make10143(scope);
      exports.localNetworkEvidenceGeneration = make10140(scope);
      exports.localNetworkEvidenceNow = fn_localNetworkEvidenceNow;
      exports.localNetworkPermissionReady = make10136(scope);
      exports.noteLanProbeEvidence = make10142(scope);
      exports.noteLocalNetworkChanged = make10139(scope);
      exports.requestLocalNetworkPermission = fn_requestLocalNetworkPermission;
      exports.resetLocalNetworkPermissionForTest = make10150(scope);
      exports.subscribeLanPermissionBlocked = make10146(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[11] = false;
      scope[16] = 3;
      scope[17] = 180000;
      scope[18] = "";
      scope[19] = 0;
      scope[20] = 0;
      scope[21] = 0;
      const value8 = -Infinity;
      scope[22] = value8;
      const global_WeakSet = H.globalValue("WeakSet");
      const value9 = Reflect.construct(global_WeakSet, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[24] = value10;
      scope[26] = false;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[27] = value12;
      return void 0;
    }, env);
  }

  // F10125 · permissions
  function make10125(env) {
    return H.capture(function permissions() {
      var r0, r1;
      r1 = env;
      r1 = r1[3];
      r1 = r1.PermissionsAndroid;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10126 · platformOs
  function make10126(env) {
    return H.capture(function platformOs() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[3];
      r3 = r2.Platform;
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.OS;
      }
      if (!(!(r2 == r0))) {
        r2 = "unknown";
      }
      return r2;
    }, env);
  }

  // F10127 · platformApiLevel
  function make10127(env) {
    return H.capture(function platformApiLevel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[3];
      r2 = r2.Platform;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.Version;
      }
      r3 = r4;
      if (!(typeof r3 === "number")) {
        r2 = globalThis;
        r2 = H.globalValue("Number");
        r3 = Reflect.apply(r2, r0, [r4]);
      }
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r4 = Reflect.apply(r2, r4, [r3]);
      r2 = 0;
      if (r4) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F10128 · permissionName
  function make10128(env) {
    return H.capture(function permissionName() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r3 = r3[3];
      r4 = r3.PermissionsAndroid;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r2 = r4 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.PERMISSIONS;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r3 = r4.ACCESS_LOCAL_NETWORK;
        }
      }
      if (!(!(r3 == r0))) {
        r3 = "android.permission.ACCESS_LOCAL_NETWORK";
      }
      return r3;
    }, env);
  }

  // F10129 · supported
  function make10129(env) {
    return H.capture(function supported() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 58;
              r1 = env;
              r0 = r1[5];
              r2 = void 0;
              r3 = Reflect.apply(r0, r2, []);
              r0 = "android";
              r0 = r3 === r0;
              if (!r0) { block = 39; continue; }
              r3 = r1[6];
              r4 = Reflect.apply(r3, r2, []);
              r3 = 37;
              r0 = r4 >= r3;
            case 39:
              handler = 58;
              if (!r0) { block = 56; continue; }
              r1 = r1[4];
              r1 = Reflect.apply(r1, r2, []);
              r1 = !r1;
              r0 = !r1;
            case 56:
              handler = -1;
              return r0;
            case 58:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F10130 · getLocalNetworkPermissionState
  function make10130(env) {
    return H.capture(function getLocalNetworkPermissionState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F10131 · _getLocalNetworkPermissionState
  function make10131(env) {
    return H.capture(function _getLocalNetworkPermissionState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22526(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F10132 · requestLocalNetworkPermission
  function make10132(env) {
    return H.capture(function requestLocalNetworkPermission() {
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

  // F10133 · _requestLocalNetworkPermission
  function make10133(env) {
    return H.capture(function _requestLocalNetworkPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22527(r4);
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

  // F10134 · ensureLocalNetworkPermission
  function make10134(env) {
    return H.capture(function ensureLocalNetworkPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F10135 · _ensureLocalNetworkPermission
  function make10135(env) {
    return H.capture(function _ensureLocalNetworkPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22528(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F10136 · localNetworkPermissionReady
  function make10136(env) {
    return H.capture(function localNetworkPermissionReady() {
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

  // F10137 · _localNetworkPermissionReady
  function make10137(env) {
    return H.capture(function _localNetworkPermissionReady() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22529(r4);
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

  // F10138 · localNetworkEvidenceNow
  function make10138(env) {
    return H.capture(function localNetworkEvidenceNow() {
      const global_performance = H.globalValue("performance");
      const get_now = global_performance.now;
      return Reflect.apply(get_now, global_performance, []);
    }, env);
  }

  // F10139 · noteLocalNetworkChanged
  function make10139(env) {
    return H.capture(function noteLocalNetworkChanged(arg1) {
      const value = env[19];
      const value2 = value + 1;
      env[19] = value2;
      env[18] = arg1;
      env[20] = 0;
      env[21] = 0;
      const value3 = -Infinity;
      env[22] = value3;
      const global_WeakSet = H.globalValue("WeakSet");
      const value4 = Reflect.construct(global_WeakSet, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      env[24] = value5;
      const value6 = env[28];
      value6();
      return void 0;
    }, env);
  }

  // F10140 · localNetworkEvidenceGeneration
  function make10140(env) {
    return H.capture(function localNetworkEvidenceGeneration() {
      return env[19];
    }, env);
  }

  // F10141 · iosLanSuspected
  function make10141(env) {
    return H.capture(function iosLanSuspected() {
      const value = env[20];
      const value2 = env[16];
      return value >= value2;
    }, env);
  }

  // F10142 · noteLanProbeEvidence
  function make10142(env) {
    return H.capture(function noteLanProbeEvidence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = r5[18];
            if (r9) { block = 39; continue; }
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[4];
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r6.currentNetworkType;
            r9 = Reflect.apply(r6, r3, []);
          case 39:
            if (r9) { block = 46; continue; }
            r9 = "";
          case 46:
            r6 = r5[3];
            r6 = r6.Platform;
            r2 = null;
            r4 = r6 == r2;
            r3 = void 0;
            r7 = void 0;
            if (r4) { block = 75; continue; }
            r7 = r6.OS;
          case 75:
            if (!(r7 == r2)) { block = 83; continue; }
            r7 = "unknown";
          case 83:
            r6 = "ios";
            if (!(r7 === r6)) { block = 374; continue; }
            r6 = arg1;
            r7 = r6.generation;
            r2 = r5[19];
            if (!(r7 === r2)) { block = 374; continue; }
            r7 = r6.attempted;
            r1 = 0;
            if (r7 <= r1) { block = 374; continue; }
            r8 = new RegExp("^(wifi|ethernet)(\\||$)", "");
            r7 = r8.test;
            r7 = Reflect.apply(r7, r8, [r9]);
            if (!r7) { block = 374; continue; }
            r7 = r6.reachable;
            if (r7) { block = 310; continue; }
            r8 = r6.at;
            r7 = r5[22];
            if (!(r8 > r7)) { block = 372; continue; }
            r9 = r5[24];
            r8 = r9.has;
            r7 = r6.round;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 372; continue; }
            r8 = r5[24];
            r7 = r8.add;
            r6 = r6.round;
            r6 = Reflect.apply(r7, r8, [r6]);
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r2 = r5[16];
            r7 = r5[20];
            r0 = 1;
            r7 = r7 + r0;
            r7 = Reflect.apply(r8, r9, [r2, r7]);
            r5[20] = r7;
            if (!(r7 >= r2)) { block = 300; continue; }
            r7 = H.globalValue("performance");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r2 = r5[17];
            r6 = r6 + r2;
            r5[21] = r6;
          case 300:
            r6 = r5[28];
            r2 = Reflect.apply(r6, r3, []);
            block = 372; continue;
          case 310:
            r5[20] = r1;
            r5[21] = r1;
            r6 = globalThis;
            r8 = H.globalValue("performance");
            r7 = r8.now;
            r7 = Reflect.apply(r7, r8, []);
            r5[22] = r7;
            r6 = H.globalValue("WeakSet");
            r7 = void 0;
            r12 = r7;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r7;
            r5[24] = r6;
            r5 = r5[28];
            r2 = Reflect.apply(r5, r3, []);
          case 372:
            return r3;
          case 374:
            return r3;
        }
      }
    }, env);
  }

  // F10143 · localNetworkAccessEvidence
  function make10143(env) {
    return H.capture(function localNetworkAccessEvidence() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = r6[3];
      r3 = r3.Platform;
      r0 = null;
      r2 = r3 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.OS;
      }
      if (!(!(r4 == r0))) {
        r4 = "unknown";
      }
      r3 = "ios";
      if (!(r4 === r3)) {
        r0 = r6[26];
        r4 = "none";
        if (r0) {
          r4 = "system";
        }
        r3 = {source: null, suspected: false, failures: 0, network: ""};
        r3.source = r4;
      } else {
        r4 = r6[20];
        r0 = r6[16];
        r2 = r4 >= r0;
        r5 = "none";
        if (r2) {
          r5 = "probe";
        }
        r4 = {source: null, suspected: null, failures: null, network: null};
        r4.source = r5;
        r5 = r6[20];
        r0 = r5 >= r0;
        r4.suspected = r0;
        r5 = r6[20];
        r4.failures = r5;
        r5 = r6[18];
        if (!(r5)) {
          r7 = r6[0];
          r6 = r6[1];
          r6 = r6[4];
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r6.currentNetworkType;
          r5 = Reflect.apply(r6, r1, []);
        }
        if (!(r5)) {
          r5 = "";
        }
        r4.network = r5;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F10144 · emit
  function make10144(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[27];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F10145 · lanPermissionBlocked
  function make10145(env) {
    return H.capture(function lanPermissionBlocked() {
      return env[26];
    }, env);
  }

  // F10146 · subscribeLanPermissionBlocked
  function make10146(env) {
    return H.capture(function subscribeLanPermissionBlocked(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[27];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22530(scope);
    }, env);
  }

  // F10147 · dismissLanPermissionBlocked
  function make10147(env) {
    return H.capture(function dismissLanPermissionBlocked() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env;
      r0 = r2[26];
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r0 = false;
      r2[26] = r0;
      r2 = r2[28];
      r0 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F10148 · noteBlocked
  function make10148(env) {
    return H.capture(function noteBlocked() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env;
      r0 = r2[26];
      r1 = void 0;
      if (!(r0)) {
        r0 = true;
        r2[26] = r0;
        r2 = r2[28];
        r0 = Reflect.apply(r2, r1, []);
        return r1;
      }
      return r1;
    }, env);
  }

  // F10149 · noteGranted
  function make10149(env) {
    return H.capture(function noteGranted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env;
      r0 = r2[26];
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r0 = false;
      r2[26] = r0;
      r2 = r2[28];
      r0 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F10150 · resetLocalNetworkPermissionForTest
  function make10150(env) {
    return H.capture(function resetLocalNetworkPermissionForTest() {
      env[11] = false;
      env[26] = false;
      env[18] = "";
      env[19] = 0;
      env[20] = 0;
      env[21] = 0;
      const value = -Infinity;
      env[22] = value;
      const global_WeakSet = H.globalValue("WeakSet");
      const value2 = Reflect.construct(global_WeakSet, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      env[24] = value3;
      return void 0;
    }, env);
  }

  // F22526
  function make22526(env) {
    return H.capture(function fn22526() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31668(scope));
    }, env);
  }

  // F22527
  function make22527(env) {
    return H.capture(function fn22527() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31669(scope));
    }, env);
  }

  // F22528
  function make22528(env) {
    return H.capture(function fn22528() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31670(scope));
    }, env);
  }

  // F22529
  function make22529(env) {
    return H.capture(function fn22529() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31671(scope));
    }, env);
  }

  // F22530
  function make22530(env) {
    return H.capture(function fn22530() {
      const get_p = env.p;
      const value = get_p[27];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F31668 · ?anon_0_
  function make31668(env) {
    return H.capture(function fn31668() {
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
              if (r0 === r4) { block = 357; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = "granted";
              r8 = "denied";
              if (r6 === r7) { block = 323; continue; }
            case 57:
              handler = 295;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 171; continue; }
              if (r5 === r6) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 116; continue; }
              r13 = r8;
              if (!r0) { block = 93; continue; }
              r13 = r9;
            case 93:
              handler = 295;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 116:
              handler = 295;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 139:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 148:
              handler = 295;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: "unsupported", done: true};
              return r6;
            case 171:
              handler = 295;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r6 = r10[8];
              r6 = Reflect.apply(r6, r11, []);
              if (r6) { block = 209; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: "unsupported", done: true};
              return r6;
            case 209:
              handler = 295;
              r1[2] = r5;
              r6 = r10[4];
              r14 = Reflect.apply(r6, r11, []);
              r13 = r14.check;
              r6 = r10[7];
              r6 = Reflect.apply(r6, r11, []);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 267:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 286:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 295:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 314; continue; }
              r1[1] = r5;
              block = 57; continue;
            case 314:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 323:
              handler = -1;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 343; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 343:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 355:
              handler = -1;
              throw r0;
            case 357:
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

  // F31669 · ?anon_0_
  function make31669(env) {
    return H.capture(function fn31669() {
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
              if (r0 === r4) { block = 552; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r5 = 1;
              r11 = true;
              r10 = "unsupported";
              r9 = "granted";
              r8 = null;
              if (r6 === r7) { block = 518; continue; }
            case 61:
              handler = 490;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 397; continue; }
              if (r5 === r6) { block = 225; continue; }
              if (r4 === r6) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 170; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15[1] = r0;
              r15 = r15[1];
              r6 = r6[4];
              r6 = Reflect.apply(r6, r12, []);
              r16 = r6.RESULTS;
              r17 = r16 == r8;
              r6 = void 0;
              if (r17) { block = 143; continue; }
              r6 = r16.GRANTED;
            case 143:
              handler = 490;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = r15 === r6;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 170:
              handler = 490;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 193:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 202:
              handler = 490;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 225:
              handler = 490;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 369; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r15 = r6[0];
              if (r15 === r9) { block = 354; continue; }
              r6 = r6[0];
              if (r6 === r10) { block = 335; continue; }
              r6 = r1[1];
              r15 = r6[11];
              if (r15) { block = 335; continue; }
              r6[11] = r11;
              r1[2] = r5;
              r15 = r6[4];
              r16 = Reflect.apply(r15, r12, []);
              r15 = r16.request;
              r6 = r6[7];
              r6 = Reflect.apply(r6, r12, []);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 335:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 354:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 369:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 388:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 397:
              handler = 490;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 462; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6 = r13[9];
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 462:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 481:
              handler = 490;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 490:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 509; continue; }
              r1[3] = r4;
              block = 61; continue;
            case 509:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 518:
              handler = -1;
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

  // F31670 · ?anon_0_
  function make31670(env) {
    return H.capture(function fn31670() {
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
              if (r0 === r4) { block = 635; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 598; continue; }
              handler = 587;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r9 = 0;
              if (r9 === r5) { block = 466; continue; }
              r7 = 1;
              if (r7 === r5) { block = 240; continue; }
              if (r4 === r5) { block = 201; continue; }
              if (r3 === r7) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              r5 = r1[0];
              r5[1] = r0;
              r10 = r5[1];
              r8 = "granted";
              if (r10 === r8) { block = 132; continue; }
              r8 = r5[1];
              r5 = "denied";
              if (!(r8 === r5)) { block = 146; continue; }
              r5 = r1[1];
              r8 = r5[29];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, []);
              block = 146; continue;
            case 132:
              handler = 587;
              r5 = r1[1];
              r8 = r5[30];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, []);
            case 146:
              handler = 587;
              r5 = r1[0];
              r8 = r5[1];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 173:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 192:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 201:
              handler = 587;
              if (r3 === r7) { block = 231; continue; }
              if (!(r3 === r4)) { block = 337; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 231:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 240:
              handler = 587;
              if (r3 === r7) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r10 = r5[0];
              r8 = "unsupported";
              if (r10 === r8) { block = 415; continue; }
              r10 = r5[0];
              r8 = "granted";
              if (r10 === r8) { block = 378; continue; }
              r8 = r1[1];
              r10 = r8[11];
              if (r10) { block = 337; continue; }
              r10 = r8[12];
              r8 = void 0;
              r10 = Reflect.apply(r10, r8, []);
              r1[2] = r4;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r10;
              return r8;
            case 337:
              handler = 587;
              r8 = r1[1];
              r10 = r8[9];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, []);
              r1[2] = r6;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 378:
              handler = 587;
              r7 = r1[1];
              r8 = r7[30];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r8 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 415:
              handler = 587;
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 438:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 466:
              handler = 587;
              r5 = 1;
              if (r3 === r5) { block = 578; continue; }
              if (r3 === r4) { block = 559; continue; }
              r7 = env.p;
              r1[1] = r7;
              r10 = H.scope(null);
              r1[0] = r10;
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r10 = r7[5];
              r11 = Reflect.apply(r10, r8, []);
              r10 = "ios";
              if (!(r11 === r10)) { block = 524; continue; }
              r7[21] = r9;
            case 524:
              handler = 587;
              r7 = r7[9];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 559:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 578:
              handler = 587;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 587:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 598:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 633; continue; }
              if (r3 === r4) { block = 621; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 621:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 633:
              handler = -1;
              throw r0;
            case 635:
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

  // F31671 · ?anon_0_
  function make31671(env) {
    return H.capture(function fn31671() {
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
              if (r0 === r4) { block = 433; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 396; continue; }
              handler = 385;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 288; continue; }
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r8 = r5[0];
              r7 = "denied";
              if (r8 === r7) { block = 124; continue; }
              r8 = r5[0];
              r5 = "granted";
              if (!(r8 === r5)) { block = 138; continue; }
              r5 = r1[1];
              r8 = r5[30];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, []);
              block = 138; continue;
            case 124:
              handler = 385;
              r5 = r1[1];
              r8 = r5[29];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, []);
            case 138:
              handler = 385;
              r5 = r1[0];
              r5 = r5[0];
              if (r5 === r7) { block = 241; continue; }
              r5 = r1[1];
              r5 = r5[5];
              r8 = void 0;
              r7 = Reflect.apply(r5, r8, []);
              r5 = "ios";
              if (!(r7 === r5)) { block = 226; continue; }
              r5 = r1[1];
              r5 = r5[25];
              r5 = Reflect.apply(r5, r8, []);
              if (!r5) { block = 226; continue; }
              r5 = r1[1];
              r7 = r5[23];
              r7 = Reflect.apply(r7, r8, []);
              r5 = r5[21];
              r7 = r7 >= r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 226:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 241:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 260:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 288:
              handler = 385;
              r5 = 1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 357; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7[9];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 357:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 376:
              handler = 385;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 385:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 396:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 419; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 419:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 431:
              handler = -1;
              throw r0;
            case 433:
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

  return make1449(void 0);
};
