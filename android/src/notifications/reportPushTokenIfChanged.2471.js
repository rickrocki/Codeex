// Metro 2471 · reportPushTokenIfChanged
module.exports = function(H) {
  // F2472
  function make2472(env) {
    return H.capture(function module2471(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17026(void 0);
      scope[6] = make17027(void 0);
      scope[7] = make17028(void 0);
      scope[10] = make17029(void 0);
      scope[11] = make17030(void 0);
      scope[12] = make17031(void 0);
      scope[13] = make17032(scope);
      scope[14] = make17033(scope);
      scope[15] = make17034(scope);
      scope[17] = make17035(scope);
      scope[18] = make17036(scope);
      scope[19] = make17037(scope);
      scope[20] = make17038(scope);
      scope[21] = make17039(scope);
      scope[22] = make17040(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reportPushTokenIfChanged = make17042(scope);
      exports.reportPushTokensIfChanged = make17041(scope);
      exports.resetPushTokenReportForTest = make17043(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      scope[3] = "/push/token";
      const value6 = [2000, 10000, 30000];
      scope[4] = value6;
      const value7 = [];
      scope[8] = value7;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[9] = value9;
      scope[16] = false;
      return void 0;
    }, env);
  }

  // F17026 · pushPlatform
  function make17026(env) {
    return H.capture(function pushPlatform() {
      return null;
    }, env);
  }

  // F17027 · controlBaseOf
  function make17027(env) {
    return H.capture(function controlBaseOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r1 = r0.controlBaseUrl;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r3 = Reflect.apply(r0, r1, []);
      r2 = r3.replace;
      r1 = "";
      r0 = new RegExp("\\/+$", "");
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F17028 · controlAuthTokenOf
  function make17028(env) {
    return H.capture(function controlAuthTokenOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = arg1;
      r2 = r1.controlReadToken;
      if (!(r2)) {
        r2 = "";
      }
      r0 = r2.trim;
      r0 = Reflect.apply(r0, r2, []);
      if (!(r0)) {
        r2 = r1.controlToken;
        if (!(r2)) {
          r2 = "";
        }
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F17029 · targetKeyOf
  function make17029(env) {
    return H.capture(function targetKeyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r0 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r4 = r3.controlBaseUrl;
      if (!(r4)) {
        r4 = "";
      }
      r0 = r4.trim;
      r6 = Reflect.apply(r0, r4, []);
      r5 = r6.replace;
      r4 = "";
      r0 = new RegExp("\\/+$", "");
      r5 = Reflect.apply(r5, r6, [r0, r4]);
      r0 = [];
      r0[0] = r5;
      r5 = r3.instanceId;
      r0[1] = r5;
      r3 = r3.deviceId;
      if (!(r3)) {
        r3 = r4;
      }
      r0[2] = r3;
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F17030 · clearTargetRetry
  function make17030(env) {
    return H.capture(function clearTargetRetry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.retryTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.retryTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.retryTimer = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17031 · stopTarget
  function make17031(env) {
    return H.capture(function stopTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.retryTimer;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.retryTimer;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2.retryTimer = r0;
      r4 = r2.controller;
      if (!(r4 == r0)) {
        r3 = r4.abort;
        r3 = Reflect.apply(r3, r4, []);
      }
      r0 = false;
      r2.pending = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17032 · isCurrentTarget
  function make17032(env) {
    return H.capture(function isCurrentTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r1 = env;
      r3 = r1[9];
      r2 = r3.get;
      r1 = r4.key;
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = r1 === r4;
      if (r1) {
        r6 = r4.session;
        r2 = globalThis;
        r5 = H.globalValue("JSON");
        r3 = r5.stringify;
        r7 = r6.controlBaseUrl;
        if (!(r7)) {
          r7 = "";
        }
        r2 = r7.trim;
        r9 = Reflect.apply(r2, r7, []);
        r8 = r9.replace;
        r7 = "";
        r2 = new RegExp("\\/+$", "");
        r8 = Reflect.apply(r8, r9, [r2, r7]);
        r2 = [];
        r2[0] = r8;
        r8 = r6.instanceId;
        r2[1] = r8;
        r6 = r6.deviceId;
        if (!(r6)) {
          r6 = r7;
        }
        r2[2] = r6;
        r3 = Reflect.apply(r3, r5, [r2]);
        r2 = r4.key;
        r1 = r3 === r2;
      }
      if (r1) {
        r2 = globalThis;
        r3 = H.globalValue("Boolean");
        r2 = r4.session;
        r5 = r2.controlBaseUrl;
        if (!(r5)) {
          r5 = "";
        }
        r2 = r5.trim;
        r7 = Reflect.apply(r2, r5, []);
        r6 = r7.replace;
        r5 = "";
        r2 = new RegExp("\\/+$", "");
        r2 = Reflect.apply(r6, r7, [r2, r5]);
        if (r2) {
          r6 = r4.session;
          r7 = r6.controlReadToken;
          if (!(r7)) {
            r7 = r5;
          }
          r4 = r7.trim;
          r4 = Reflect.apply(r4, r7, []);
          if (!(r4)) {
            r6 = r6.controlToken;
            if (!(r6)) {
              r6 = r5;
            }
            r5 = r6.trim;
            r4 = Reflect.apply(r5, r6, []);
          }
          r2 = r4;
        }
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F17033 · scheduleTargetRetry
  function make17033(env) {
    return H.capture(function scheduleTargetRetry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r5 = r4[13];
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r3]);
      if (r5) {
        r5 = r3.retryTimer;
        r1 = null;
        if (!(!(r5 === r1))) {
          r6 = r3.retryCount;
          r5 = r4[4];
          r4 = r5.length;
          if (!(r6 >= r4)) {
            r4 = r3.retryCount;
            r4 = H.numeric(r4);
            r6 = H.inc(r4);
            r3.retryCount = r6;
            r5 = r5[r4];
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r2 = make27416(r2);
            r2 = Reflect.apply(r4, r0, [r2, r5]);
            r3.retryTimer = r2;
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F17034 · syncTargets
  function make17034(env) {
    return H.capture(function syncTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r3 = void 0;
              r15 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r3 = r2[8];
              r7 = r3;
              r4 = H.begin(r7);
              r3 = null;
            case 48:
              handler = -1;
              r10 = r7;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 192; continue; }
              handler = 185;
              r9 = r11;
              r10 = r2[6];
              r10 = Reflect.apply(r10, r0, [r11]);
              if (!r10) { block = 95; continue; }
              r11 = r2[7];
              r10 = r9;
              r10 = Reflect.apply(r11, r0, [r10]);
              if (r10) { block = 97; continue; }
            case 95:
              handler = 185;
              block = 48; continue;
            case 97:
              handler = 185;
              r11 = r2[10];
              r10 = r9;
              r12 = Reflect.apply(r11, r0, [r10]);
              r8 = r12;
              r11 = r2[9];
              r10 = r11.get;
              r12 = Reflect.apply(r10, r11, [r12]);
              if (!(r12 == r3)) { block = 157; continue; }
              r10 = {key: null, session: null, lastReported: null, pending: false, inFlight: null, controller: null, retryTimer: null, retryCount: 0, retryValue: null};
              r11 = r8;
              r10.key = r11;
              r11 = r9;
              r10.session = r11;
              r12 = r10;
            case 157:
              handler = 185;
              r10 = r9;
              r12.session = r10;
              r11 = r1.set;
              r10 = r8;
              r10 = Reflect.apply(r11, r1, [r10, r12]);
              block = 48; continue;
            case 185:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 192:
              handler = -1;
              r7 = r2[9];
              r3 = r7;
              r4 = H.begin(r3);
            case 202:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 327; continue; }
              handler = 320;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 244; continue; }
              r9 = r11;
            case 244:
              handler = 320;
              r6 = r9;
              r9 = void 0;
              if (r8) { block = 277; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 277; continue; }
              r9 = r11;
              r8 = r10;
            case 277:
              handler = 320;
              r5 = r9;
              if (r8) { block = 286; continue; }
              H.close(r7, false);
            case 286:
              handler = 320;
              r8 = r1.get;
              r7 = r6;
              r8 = Reflect.apply(r8, r1, [r7]);
              r7 = r5;
              if (r8 === r7) { block = 318; continue; }
              r8 = r2[12];
              r7 = r5;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 318:
              handler = 320;
              block = 202; continue;
            case 320:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 327:
              handler = -1;
              r2[9] = r1;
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

  // F17035 · wireResumeRetry
  function make17035(env) {
    return H.capture(function wireResumeRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              if (r0) { block = 123; continue; }
              r0 = true;
              r1[16] = r0;
              handler = 111;
              r0 = H.scope(env);
              r4 = r1[0];
              r2 = r1[1];
              r5 = r2[3];
              r3 = void 0;
              r6 = Reflect.apply(r4, r3, [r5]);
              r5 = r6.isAppActive;
              r0[0] = r5;
              r5 = r6.onAppLeave;
              r6 = r6.onAppResume;
              r2 = r2[4];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.subscribeNetworkChange;
              r4 = make27417(r0);
              r0[1] = r4;
              r4 = Reflect.apply(r6, r3, [r4]);
              r4 = make27418(r1);
              r4 = Reflect.apply(r5, r3, [r4]);
              r0 = make27419(r0);
              r0 = Reflect.apply(r2, r3, [r0]);
              block = 119; continue;
            case 111:
              handler = -1;
              r0 = caught;
              r0 = false;
              r1[16] = r0;
            case 119:
              handler = -1;
              r0 = void 0;
              return r0;
            case 123:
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

  // F17036 · sendTarget
  function make17036(env) {
    return H.capture(function sendTarget(arg1, arg2) {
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

  // F17037 · _sendTarget
  function make17037(env) {
    return H.capture(function _sendTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27420(r4);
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

  // F17038 · reportTarget
  function make17038(env) {
    return H.capture(function reportTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r0 = true;
      r1.pending = r0;
      r3 = r1.inFlight;
      if (!(r3)) {
        r5 = env;
        r3 = globalThis;
        r4 = H.globalValue("AbortController");
        r6 = void 0;
        r8 = r6;
        r4 = Reflect.construct(r4, []);
        r4 = H.isObject(r4) ? r4 : r6;
        r2[1] = r4;
        r1.controller = r4;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.then;
        r5 = r5[2];
        r5 = r5.default;
        r0 = void 0;
        r2 = make27421(r2);
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1.inFlight = r2;
        r2 = r1.inFlight;
        return r2;
      }
      r1 = r1.inFlight;
      return r1;
    }, env);
  }

  // F17039 · reportTargets
  function make17039(env) {
    return H.capture(function reportTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F17040 · _reportTargets
  function make17040(env) {
    return H.capture(function _reportTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27422(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F17041 · reportPushTokensIfChanged
  function make17041(env) {
    return H.capture(function reportPushTokensIfChanged(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      env[8] = value;
      const value2 = env[21];
      return value2();
    }, env);
  }

  // F17042 · reportPushTokenIfChanged
  function make17042(env) {
    return H.capture(function reportPushTokenIfChanged(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (!(r3)) {
        r4 = [];
      } else {
        r2 = [];
        r2[0] = r3;
        r4 = r2;
      }
      r2 = env;
      r3 = [];
      r5 = 0;
      r7 = r3;
      r6 = r4;
      r0 = H.append(r7, r6, r5);
      r2[8] = r3;
      r2 = r2[21];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      return r2;
    }, env);
  }

  // F17043 · resetPushTokenReportForTest
  function make17043(env) {
    return H.capture(function resetPushTokenReportForTest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[9];
              r0 = r1.values;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r3 = H.begin(r1);
              r0 = void 0;
            case 24:
              handler = -1;
              r4 = r1;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 56; continue; }
              handler = 49;
              r4 = r2[12];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 24; continue;
            case 49:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 56:
              handler = -1;
              r1 = [];
              r2[8] = r1;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r3 = void 0;
              r7 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r2[9] = r1;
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

  // F27416
  function make27416(env) {
    return H.capture(function fn27416() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[0];
      r0 = null;
      r2.retryTimer = r0;
      r6 = env.p;
      r3 = r6[13];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r2]);
      if (r3) {
        r3 = H.scope(r6);
        r3[0] = r2;
        r1 = true;
        r2.pending = r1;
        r4 = r2.inFlight;
        if (!(r4)) {
          r4 = globalThis;
          r5 = H.globalValue("AbortController");
          r7 = void 0;
          r9 = r7;
          r5 = Reflect.construct(r5, []);
          r5 = H.isObject(r5) ? r5 : r7;
          r3[1] = r5;
          r2.controller = r5;
          r5 = H.globalValue("Promise");
          r4 = r5.resolve;
          r5 = Reflect.apply(r4, r5, []);
          r4 = r5.then;
          r6 = r6[2];
          r6 = r6.default;
          r3 = make27421(r3);
          r3 = Reflect.apply(r6, r0, [r3]);
          r3 = Reflect.apply(r4, r5, [r3]);
          r2.inFlight = r3;
          r3 = r2.inFlight;
        } else {
          r2 = r2.inFlight;
        }
      }
      return r0;
    }, env);
  }

  // F27417 · retry
  function make27417(env) {
    return H.capture(function retry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[0];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              if (r1) { block = 18; continue; }
              return r0;
            case 18:
              handler = -1;
              r1 = env.p;
              r3 = r1[9];
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, []);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = 0;
            case 42:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 80; continue; }
              handler = 73;
              r6 = r1[11];
              r6 = Reflect.apply(r6, r0, [r5]);
              r5.retryCount = r2;
              block = 42; continue;
            case 73:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 80:
              handler = -1;
              r1 = r1[21];
              r1 = Reflect.apply(r1, r0, []);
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

  // F27418
  function make27418(env) {
    return H.capture(function fn27418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[9];
              r0 = r1.values;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 24:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 56; continue; }
              handler = 49;
              r4 = r3[12];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 24; continue;
            case 49:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 56:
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

  // F27419
  function make27419(env) {
    return H.capture(function fn27419(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[1];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27420
  function make27420(env) {
    return H.capture(function fn27420(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make34280(scope));
    }, env);
  }

  // F27421
  function make27421(env) {
    return H.capture(function fn27421() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34281(scope));
    }, env);
  }

  // F27422
  function make27422(env) {
    return H.capture(function fn27422() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make34282(scope));
    }, env);
  }

  // F34280 · ?anon_0_
  function make34280(env) {
    return H.capture(function fn34280(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1070; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = null;
              r10 = "";
              r9 = globalThis;
              r8 = "Bearer ";
              if (r6 === r7) { block = 1036; continue; }
            case 63:
              handler = 1008;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r14 === r6) { block = 895; continue; }
              if (r5 === r6) { block = 834; continue; }
              if (r4 === r6) { block = 296; continue; }
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 264; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r6[5] = r0;
              r15 = r15[13];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r12, [r6]);
              if (!r6) { block = 217; continue; }
              r6 = r1[2];
              r6 = r6[1];
              r6 = r6.aborted;
              if (r6) { block = 217; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r6 = r6.ok;
              if (!r6) { block = 217; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r17 = r6[0];
              r16 = r6[3];
              r17.lastReported = r16;
              r16 = r6[0];
              r16.retryCount = r14;
              r15 = r15[11];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r12, [r6]);
              block = 255; continue;
            case 217:
              handler = 1008;
              r6 = r1[2];
              r6 = r6[1];
              r6 = r6.aborted;
              if (r6) { block = 255; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r15 = r15[14];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r12, [r6]);
            case 255:
              handler = 1008;
              r1[4] = r14;
              block = 876; continue;
            case 264:
              handler = 1008;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 287:
              handler = 1008;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 296:
              handler = 1008;
              if (r3 === r5) { block = 825; continue; }
              if (r3 === r4) { block = 802; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r6[3] = r0;
              r15 = r15[13];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r12, [r6]);
              if (!r6) { block = 779; continue; }
              r6 = r1[2];
              r6 = r6[1];
              r6 = r6.aborted;
              if (r6) { block = 779; continue; }
              r6 = r1[2];
              r15 = r6[3];
              if (r15) { block = 412; continue; }
              r15 = r1[3];
              r16 = r15[14];
              r15 = r6[0];
              r15 = Reflect.apply(r16, r12, [r15]);
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 412:
              handler = 1008;
              r15 = r6[3];
              r6 = r6[0];
              r6 = r6.lastReported;
              if (r15 === r6) { block = 756; continue; }
              r6 = r1[2];
              r15 = r6[3];
              r6[4] = r15;
              r15 = r6[4];
              r6 = r6[0];
              r6 = r6.retryValue;
              if (r15 === r6) { block = 508; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r16 = r15[11];
              r15 = r6[0];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r6[0];
              r15.retryCount = r14;
              r15 = r6[0];
              r6 = r6[4];
              r15.retryValue = r6;
            case 508:
              handler = 1008;
              r17 = r1[2];
              r19 = r1[3];
              r16 = H.globalValue("fetch");
              r15 = r19[6];
              r6 = r17[0];
              r6 = r6.session;
              r18 = Reflect.apply(r15, r12, [r6]);
              r15 = r19[3];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r15 = Reflect.apply(r6, r10, [r18, r15]);
              r6 = {method: "POST", headers: null, body: null, signal: null};
              r18 = {"content-type": "application/json", "x-dsh-instance": null, authorization: null};
              r20 = r17[0];
              r20 = r20.session;
              r20 = r20.instanceId;
              r18["x-dsh-instance"] = r20;
              r20 = r19[7];
              r19 = r17[0];
              r19 = r19.session;
              r20 = Reflect.apply(r20, r12, [r19]);
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r8, [r20]);
              r18.authorization = r19;
              r6.headers = r18;
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r17 = r17[0];
              r17 = r17.session;
              r21 = r17.deviceId;
              if (r21) { block = 672; continue; }
              r21 = r10;
            case 672:
              handler = 1008;
              r18 = {deviceId: null, token: null, platform: null};
              r17 = r1[2];
              r18.deviceId = r21;
              r21 = r17[3];
              r18.token = r21;
              r21 = r17[2];
              r18.platform = r21;
              r18 = Reflect.apply(r19, r20, [r18]);
              r6.body = r18;
              r17 = r17[1];
              r6.signal = r17;
              r15 = Reflect.apply(r16, r12, [r15, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 756:
              handler = 1008;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 779:
              handler = 1008;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 802:
              handler = 1008;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 825:
              handler = 1008;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 834:
              handler = 1008;
              r6 = r1[2];
              r1[4] = r14;
              r6 = r6[1];
              r6 = r6.aborted;
              if (r6) { block = 876; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r15 = r15[14];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r12, [r6]);
            case 876:
              handler = 1008;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 895:
              handler = 1008;
              if (r3 === r5) { block = 999; continue; }
              if (r3 === r4) { block = 980; continue; }
              r1[3] = r13;
              r6 = H.scope(null);
              r1[2] = r6;
              r15 = r1[0];
              r6[0] = r15;
              r15 = r1[1];
              r6[1] = r15;
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              r6[5] = r12;
              r15 = r13[5];
              r15 = Reflect.apply(r15, r12, []);
              r6[2] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 980:
              handler = 1008;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 999:
              handler = 1008;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1008:
              handler = -1;
              r6 = caught;
              r15 = r1[4];
              if (r14 === r15) { block = 1027; continue; }
              r1[5] = r5;
              block = 63; continue;
            case 1027:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1036:
              handler = -1;
              if (r3 === r5) { block = 1068; continue; }
              if (r3 === r4) { block = 1056; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1056:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1068:
              handler = -1;
              throw r0;
            case 1070:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F34281 · ?anon_0_
  function make34281(env) {
    return H.capture(function fn34281() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 968; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = null;
              r11 = false;
              r10 = globalThis;
              r9 = "push:";
              r8 = env.p;
              if (r15 === r7) { block = 934; continue; }
            case 61:
              handler = 899;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 524; continue; }
              if (r5 === r15) { block = 404; continue; }
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 265; continue; }
              r15 = r1[1];
              r15 = r15[1];
              r15 = r15.signal;
              r15 = r15.aborted;
              if (r15) { block = 189; continue; }
              r15 = r1[1];
              r15 = r15[0];
              r15 = r15.retryValue;
              if (r15 === r12) { block = 189; continue; }
              r15 = r1[1];
              r16 = r15[0];
              r16 = r16.retryValue;
              r15 = r15[0];
              r15 = r15.lastReported;
              if (r16 === r15) { block = 189; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[14];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
            case 189:
              handler = 899;
              r15 = r1[1];
              r15 = r15[0];
              r15 = r15.pending;
              if (!r15) { block = 741; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[13];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
              if (!r15) { block = 741; continue; }
              r15 = r1[1];
              r15 = r15[1];
              r15 = r15.signal;
              r15 = r15.aborted;
              if (r15) { block = 741; continue; }
              block = 609; continue;
            case 265:
              handler = 899;
              r1[3] = r14;
              r15 = r1[1];
              r16 = r15[0];
              r16.inFlight = r12;
              r16 = r15[0];
              r16 = r16.controller;
              r15 = r15[1];
              if (!(r16 === r15)) { block = 315; continue; }
              r15 = r1[1];
              r15 = r15[0];
              r15.controller = r12;
            case 315:
              handler = 899;
              r15 = r1[1];
              r15 = r15[0];
              r15 = r15.pending;
              if (!r15) { block = 376; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[13];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
              if (!r15) { block = 376; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[20];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
            case 376:
              handler = 899;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 395:
              handler = 899;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 404:
              handler = 899;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r17 = r16[0];
              r17.inFlight = r12;
              r17 = r16[0];
              r17 = r17.controller;
              r16 = r16[1];
              if (!(r17 === r16)) { block = 461; continue; }
              r16 = r1[1];
              r16 = r16[0];
              r16.controller = r12;
            case 461:
              handler = 899;
              r16 = r1[1];
              r16 = r16[0];
              r16 = r16.pending;
              if (!r16) { block = 522; continue; }
              r16 = r1[1];
              r17 = r16.p;
              r17 = r17[13];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r13, [r16]);
              if (!r16) { block = 522; continue; }
              r16 = r1[1];
              r17 = r16.p;
              r17 = r17[20];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r13, [r16]);
            case 522:
              handler = 899;
              throw r15;
            case 524:
              handler = 899;
              if (r3 === r5) { block = 890; continue; }
              if (r3 === r4) { block = 871; continue; }
              r1[1] = r8;
              r1[0] = r8;
              r1[3] = r5;
              r15 = r8[0];
              r15 = r15.pending;
              if (!r15) { block = 741; continue; }
              r15 = r8.p;
              r16 = r15[13];
              r15 = r8[0];
              r15 = Reflect.apply(r16, r13, [r15]);
              if (!r15) { block = 741; continue; }
              r15 = r8[1];
              r15 = r15.signal;
              r15 = r15.aborted;
              if (r15) { block = 741; continue; }
            case 609:
              handler = 899;
              r15 = r1[0];
              r19 = r1[1];
              r16 = r19[0];
              r16.pending = r11;
              r16 = r19.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r13, [r16]);
              r18 = r16.runResumeWork;
              r16 = r19[0];
              r17 = r16.key;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r9, [r17]);
              r16 = {signal: null, timeoutMs: 10000};
              r19 = r19[1];
              r19 = r19.signal;
              r16.signal = r19;
              r15 = make37549(r15);
              r16 = Reflect.apply(r18, r13, [r17, r15, r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 741:
              handler = 899;
              r1[3] = r14;
              r15 = r1[1];
              r16 = r15[0];
              r16.inFlight = r12;
              r16 = r15[0];
              r16 = r16.controller;
              r15 = r15[1];
              if (!(r16 === r15)) { block = 791; continue; }
              r15 = r1[1];
              r15 = r15[0];
              r15.controller = r12;
            case 791:
              handler = 899;
              r15 = r1[1];
              r15 = r15[0];
              r15 = r15.pending;
              if (!r15) { block = 852; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[13];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
              if (!r15) { block = 852; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r16 = r16[20];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
            case 852:
              handler = 899;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 871:
              handler = 899;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 890:
              handler = 899;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 899:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 925; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 925:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 934:
              handler = -1;
              if (r3 === r5) { block = 966; continue; }
              if (r3 === r4) { block = 954; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 954:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 966:
              handler = -1;
              throw r0;
            case 968:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F34282 · ?anon_0_
  function make34282(env) {
    return H.capture(function fn34282() {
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
              if (r0 === r4) { block = 241; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 204; continue; }
              handler = 193;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 193;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 193;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 193;
              r5 = 1;
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r5 = env.p;
              r8 = r5[15];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r5 = r5[5];
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 165:
              handler = 193;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 184:
              handler = 193;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 193:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 204:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 227; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 227:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 239:
              handler = -1;
              throw r0;
            case 241:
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

  // F37549
  function make37549(env) {
    return H.capture(function fn37549(arg1) {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  return make2472(void 0);
};
