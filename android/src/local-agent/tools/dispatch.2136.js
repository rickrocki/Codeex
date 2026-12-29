// Metro 2136 · dispatch
module.exports = function(H) {
  // F2137
  function make2137(env) {
    return H.capture(function module2136(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make15011(scope);
      scope[9] = make15013(scope);
      scope[10] = make15016(scope);
      scope[11] = make15019(scope);
      scope[12] = make15020(scope);
      scope[13] = make15021(void 0);
      scope[14] = make15022(scope);
      scope[15] = make15023(scope);
      scope[16] = make15024(scope);
      scope[17] = make15025(scope);
      scope[18] = make15026(scope);
      scope[19] = make15027(scope);
      scope[20] = make15028(scope);
      scope[21] = make15029(scope);
      scope[22] = make15030(scope);
      scope[23] = make15031(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dispatch = make15012(scope);
      exports.onTaskSettled = make15018(scope);
      exports.resumeRun = make15017(scope);
      exports.status = make15014(scope);
      exports.stop = make15015(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = [];
      value5[0] = 1500;
      value5[1] = 5000;
      value5[2] = 10000;
      value5[3] = 30000;
      scope[3] = value5;
      scope[4] = 1800000;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      scope[6] = 0;
      scope[7] = false;
      return void 0;
    }, env);
  }

  // F15011 · nextTaskId
  function make15011(env) {
    return H.capture(function nextTaskId() {
      const value = env[6];
      const value2 = value + 1;
      env[6] = value2;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value3.toString;
      const value4 = Reflect.apply(get_toString, value3, [36]);
      const value5 = env[6];
      const get_toString2 = value5.toString;
      const value6 = Reflect.apply(get_toString2, value5, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "task-", [value4, "-", value6]);
    }, env);
  }

  // F15012 · dispatch
  function make15012(env) {
    return H.capture(function dispatch(arg1, arg2, arg3) {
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

  // F15013 · _dispatch
  function make15013(env) {
    return H.capture(function _dispatch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25627(r4);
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

  // F15014 · status
  function make15014(env) {
    return H.capture(function status(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[5];
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.snapshot;
      }
      if (!(!(r2 == r0))) {
        r2 = {state: "failed", errorCode: "unknown-task"};
      }
      return r2;
    }, env);
  }

  // F15015 · stop
  function make15015(env) {
    return H.capture(function stop(arg1) {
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

  // F15016 · _stop
  function make15016(env) {
    return H.capture(function _stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25628(r4);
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

  // F15017 · resumeRun
  function make15017(env) {
    return H.capture(function resumeRun(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[2];
        r3 = Reflect.apply(r4, r0, [r3]);
        r7 = r3.sourceLocalAgentText;
      }
      r6 = arg1;
      r8 = r2[5];
      r4 = r8.has;
      r3 = r6.taskId;
      r3 = Reflect.apply(r4, r8, [r3]);
      if (!(r3)) {
        r5 = r2[0];
        r4 = r2[1];
        r3 = r4[3];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getDeviceApis;
        r11 = Reflect.apply(r3, r0, []);
        r1 = null;
        r1 = r11 == r1;
        r3 = void 0;
        if (!(r1)) {
          r10 = r11.get;
          r9 = r6.deviceId;
          r3 = Reflect.apply(r10, r11, [r9]);
        }
        if (!(r3)) {
          return r0;
        }
        r3 = {taskId: null, deviceId: null, sessionId: null, snapshot: null, watchers: null, timer: null, failures: 0, baselineTurn: null, startedAt: null, stopping: false, polling: false, text: null};
        r9 = r6.taskId;
        r3.taskId = r9;
        r9 = r6.deviceId;
        r3.deviceId = r9;
        r9 = r6.sessionId;
        r3.sessionId = r9;
        r9 = {state: "running"};
        r3.snapshot = r9;
        r9 = globalThis;
        r9 = H.globalValue("Set");
        r10 = void 0;
        r14 = r10;
        r9 = Reflect.construct(r9, []);
        r9 = H.isObject(r9) ? r9 : r10;
        r3.watchers = r9;
        r9 = r6.baselineTurn;
        r3.baselineTurn = r9;
        r9 = r6.startedAt;
        r3.startedAt = r9;
        r3.text = r7;
        r7 = r8.set;
        r6 = r6.taskId;
        r6 = Reflect.apply(r7, r8, [r6, r3]);
        r1 = r2[7];
        if (!(r1)) {
          r1 = true;
          r2[7] = r1;
          r6 = r4[5];
          r6 = Reflect.apply(r5, r0, [r6]);
          r7 = r6.onAppLeave;
          r6 = make25636(r2);
          r6 = Reflect.apply(r7, r0, [r6]);
          r6 = r4[5];
          r6 = Reflect.apply(r5, r0, [r6]);
          r7 = r6.onAppResume;
          r6 = make25637(r2);
          r6 = Reflect.apply(r7, r0, [r6]);
        }
        r4 = r4[5];
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.isAppActive;
        r4 = Reflect.apply(r4, r0, []);
        if (r4) {
          r2 = r2[15];
          r2 = Reflect.apply(r2, r0, [r3]);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F15018 · onTaskSettled
  function make15018(env) {
    return H.capture(function onTaskSettled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(null);
      r5 = arg2;
      r1[0] = r5;
      r2 = env;
      r4 = r2[5];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1[1] = r2;
      if (!(r2)) {
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r6 = Reflect.apply(r3, r4, []);
        r4 = r6.then;
        r3 = make25629(r1);
        r3 = Reflect.apply(r4, r6, [r3]);
        r0 = void 0;
        r3 = make25630(r0);
        return r3;
      }
      r3 = r2.snapshot;
      r4 = r3.state;
      r3 = "running";
      if (!(!(r4 === r3))) {
        r4 = r2.watchers;
        r3 = r4.add;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = make25633(r1);
        return r3;
      }
      r2 = r2.snapshot;
      r1[2] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.then;
      r1 = make25631(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      r1 = make25632(r0);
      return r1;
    }, env);
  }

  // F15019 · settle
  function make15019(env) {
    return H.capture(function settle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r0 = void 0;
              r4 = void 0;
              r1 = r2.snapshot;
              r3 = r1.state;
              r1 = "running";
              if (!(r3 === r1)) { block = 278; continue; }
              r1 = env;
              r3 = arg2;
              r2.snapshot = r3;
              r5 = r1[13];
              r5 = Reflect.apply(r5, r0, [r2]);
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[4];
              r1 = Reflect.apply(r5, r0, [r1]);
              r6 = r1.settleRun;
              r5 = r2.taskId;
              r1 = {state: null};
              r7 = r3.state;
              r1.state = r7;
              r7 = r3.summary;
              if (r7) { block = 106; continue; }
              r7 = {};
              block = 124; continue;
            case 106:
              handler = -1;
              r8 = {summary: null};
              r9 = r3.summary;
              r8.summary = r9;
              r7 = r8;
            case 124:
              handler = -1;
              r11 = r1;
              r10 = r7;
              r7 = H.spread(r11, r10);
              r7 = r3.errorCode;
              if (r7) { block = 147; continue; }
              r7 = {};
              block = 166; continue;
            case 147:
              handler = -1;
              r8 = {errorCode: null};
              r9 = r3.errorCode;
              r8.errorCode = r9;
              r7 = r8;
            case 166:
              handler = -1;
              r11 = r1;
              r10 = r7;
              r7 = H.spread(r11, r10);
              r6 = Reflect.apply(r6, r0, [r5, r1]);
              r5 = r6.catch;
              r1 = make25634(r0);
              r1 = Reflect.apply(r5, r6, [r1]);
              r5 = r2.watchers;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r6 = void 0;
              r12 = r6;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r6;
              r2.watchers = r1;
              r1 = r5;
              r2 = H.begin(r1);
            case 238:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 276; continue; }
              handler = 269;
              r4 = r5;
              handler = 265;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 267; continue;
            case 265:
              handler = 269;
              r5 = caught;
            case 267:
              handler = 269;
              block = 238; continue;
            case 269:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 276:
              handler = -1;
              return r0;
            case 278:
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

  // F15020 · startPolling
  function make15020(env) {
    return H.capture(function startPolling(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r4 = r3.snapshot;
      r5 = r4.state;
      r4 = "running";
      if (!(!(r5 === r4))) {
        r4 = r3.timer;
        r1 = null;
        if (!(!(r4 === r1))) {
          r6 = env;
          r5 = r6[0];
          r4 = r6[1];
          r4 = r4[5];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r4.isAppActive;
          r4 = Reflect.apply(r4, r1, []);
          if (!(r4)) {
            return r1;
          }
          r4 = globalThis;
          r5 = H.globalValue("setTimeout");
          r10 = r3.failures;
          r8 = H.globalValue("Math");
          r7 = r8.min;
          r9 = H.globalValue("Math");
          r4 = r9.max;
          r0 = 0;
          r4 = Reflect.apply(r4, r9, [r10, r0]);
          r6 = r6[3];
          r9 = r6.length;
          r0 = 1;
          r0 = r9 - r0;
          r4 = Reflect.apply(r7, r8, [r4, r0]);
          r4 = r6[r4];
          r2 = make25635(r2);
          r2 = Reflect.apply(r5, r1, [r2, r4]);
          r3.timer = r2;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15021 · stopPolling
  function make15021(env) {
    return H.capture(function stopPolling(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.timer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.timer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.timer = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15022 · bindAppEdges
  function make15022(env) {
    return H.capture(function bindAppEdges() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[7];
      if (!(r0)) {
        r0 = true;
        r1[7] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r4 = r2[5];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r5 = r4.onAppLeave;
        r4 = make25636(r1);
        r4 = Reflect.apply(r5, r0, [r4]);
        r2 = r2[5];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.onAppResume;
        r1 = make25637(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15023 · poll
  function make15023(env) {
    return H.capture(function poll(arg1) {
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

  // F15024 · _poll
  function make15024(env) {
    return H.capture(function _poll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25638(r4);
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

  // F15025 · readTurnState
  function make15025(env) {
    return H.capture(function readTurnState(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F15026 · _readTurnState
  function make15026(env) {
    return H.capture(function _readTurnState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25639(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F15027 · readBaselineTurn
  function make15027(env) {
    return H.capture(function readBaselineTurn(arg1, arg2) {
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

  // F15028 · _readBaselineTurn
  function make15028(env) {
    return H.capture(function _readBaselineTurn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25640(r4);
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

  // F15029 · buildSummary
  function make15029(env) {
    return H.capture(function buildSummary(arg1, arg2, arg3) {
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

  // F15030 · _buildSummary
  function make15030(env) {
    return H.capture(function _buildSummary() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25641(r4);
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

  // F15031 · compressStopSummary
  function make15031(env) {
    return H.capture(function compressStopSummary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg1;
      if (!(r3)) {
        r4 = "";
        return r4;
      }
      r5 = [];
      r4 = r3.did;
      r4 = r4.length;
      r1 = 0;
      if (!(!(r4 > r1))) {
        r6 = r5.push;
        r7 = r3.did;
        r4 = r7.slice;
        r0 = 3;
        r11 = Reflect.apply(r4, r7, [r1, r0]);
        r4 = [];
        r12 = r4;
        r10 = 0;
        r0 = H.append(r12, r11, r10);
        r12 = r6;
        r11 = r4;
        r10 = r5;
        r4 = Reflect.apply(r12, r10, r11);
      }
      r4 = r3.closing;
      if (r4) {
        r6 = r5.push;
        r4 = r3.closing;
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r6 = arg2;
      r4 = r3.unfinished;
      if (r4) {
        r4 = r3.unfinished;
        r4 = r4.length;
        if (!(!(r4 > r1))) {
          r4 = r5.push;
          r7 = {items: null};
          r8 = r3.unfinished;
          r3 = r8.slice;
          r0 = 2;
          r9 = Reflect.apply(r3, r8, [r1, r0]);
          r8 = r9.join;
          r3 = "localAgentChat.common.listSep";
          r2 = void 0;
          r3 = Reflect.apply(r6, r2, [r3]);
          r3 = Reflect.apply(r8, r9, [r3]);
          r7.items = r3;
          r3 = "localAgentChat.task.unfinished";
          r3 = Reflect.apply(r6, r2, [r3, r7]);
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      r4 = r5.join;
      r3 = "localAgentChat.common.segmentSep";
      r2 = void 0;
      r3 = Reflect.apply(r6, r2, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F25627
  function make25627(env) {
    return H.capture(function fn25627(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      const value2 = arguments[4];
      scope[4] = value2;
      const value3 = arguments[5];
      scope[5] = value3;
      scope[9] = 0;
      scope[10] = 0;
      const value4 = H.generator(make33283(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F25628
  function make25628(env) {
    return H.capture(function fn25628(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33284(scope));
    }, env);
  }

  // F25629
  function make25629(env) {
    return H.capture(function fn25629() {
      const value = env[0];
      const value2 = {state: "failed", errorCode: "unknown-task"};
      return value(value2);
    }, env);
  }

  // F25630
  function make25630(env) {
    return H.capture(function fn25630() {
      return void 0;
    }, env);
  }

  // F25631
  function make25631(env) {
    return H.capture(function fn25631() {
      const value = env[0];
      const value2 = env[2];
      return value(value2);
    }, env);
  }

  // F25632
  function make25632(env) {
    return H.capture(function fn25632() {
      return void 0;
    }, env);
  }

  // F25633
  function make25633(env) {
    return H.capture(function fn25633() {
      const value = env[1];
      const get_watchers = value.watchers;
      const get_delete = get_watchers.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_watchers, [value2]);
      return void 0;
    }, env);
  }

  // F25634
  function make25634(env) {
    return H.capture(function fn25634() {
      return void 0;
    }, env);
  }

  // F25635
  function make25635(env) {
    return H.capture(function fn25635() {
      const value = env[0];
      value.timer = null;
      const get_p = env.p;
      const value2 = get_p[15];
      value2(value);
      return void 0;
    }, env);
  }

  // F25636
  function make25636(env) {
    return H.capture(function fn25636() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[5];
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
              r4 = r3[13];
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

  // F25637
  function make25637(env) {
    return H.capture(function fn25637() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = r5[5];
              r1 = r2.values;
              r9 = Reflect.apply(r1, r2, []);
              r1 = [];
              r8 = 0;
              r10 = r1;
              r2 = H.append(r10, r9, r8);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "running";
            case 43:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 107; continue; }
              handler = 100;
              r4 = r6;
              r6 = r6.snapshot;
              r6 = r6.state;
              if (!(r6 === r1)) { block = 98; continue; }
              r6 = r5[13];
              r7 = r4;
              r6 = Reflect.apply(r6, r0, [r7]);
              r6 = r5[15];
              r6 = Reflect.apply(r6, r0, [r7]);
              block = 43; continue;
            case 98:
              handler = 100;
              block = 43; continue;
            case 100:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 107:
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

  // F25638
  function make25638(env) {
    return H.capture(function fn25638(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make33285(scope));
    }, env);
  }

  // F25639
  function make25639(env) {
    return H.capture(function fn25639(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make33286(scope));
    }, env);
  }

  // F25640
  function make25640(env) {
    return H.capture(function fn25640(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33287(scope));
    }, env);
  }

  // F25641
  function make25641(env) {
    return H.capture(function fn25641(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make33288(scope));
    }, env);
  }

  // F33283 · ?anon_0_
  function make33283(env) {
    return H.capture(function fn33283(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 1424; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1387; continue; }
              handler = 1376;
              r2 = r4;
              r1[10] = r4;
              r7 = r1[9];
              r5 = 0;
              if (r5 === r7) { block = 1166; continue; }
              r5 = 1;
              if (r5 === r7) { block = 842; continue; }
              if (r4 === r7) { block = 742; continue; }
              if (r6 === r7) { block = 622; continue; }
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 594; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r10 = r8[8];
              r9 = void 0;
              r10 = Reflect.apply(r10, r9, []);
              r7[10] = r10;
              r11 = globalThis;
              r12 = H.globalValue("Date");
              r10 = r12.now;
              r10 = Reflect.apply(r10, r12, []);
              r7[11] = r10;
              r10 = {taskId: null, deviceId: null, sessionId: null, snapshot: null, watchers: null, timer: null, failures: 0, baselineTurn: null, startedAt: null, stopping: false, polling: false, text: null};
              r12 = r7[10];
              r10.taskId = r12;
              r12 = r7[0];
              r10.deviceId = r12;
              r12 = r7[8];
              r10.sessionId = r12;
              r12 = {state: "running"};
              r10.snapshot = r12;
              r11 = H.globalValue("Set");
              r12 = void 0;
              r16 = r12;
              r11 = Reflect.construct(r11, []);
              r11 = H.isObject(r11) ? r11 : r12;
              r10.watchers = r11;
              r11 = r7[9];
              r10.baselineTurn = r11;
              r11 = r7[11];
              r10.startedAt = r11;
              r11 = r7[3];
              r10.text = r11;
              r7[12] = r10;
              r13 = r8[5];
              r12 = r13.set;
              r11 = r7[10];
              r10 = r7[12];
              r10 = Reflect.apply(r12, r13, [r11, r10]);
              r10 = r8[14];
              r10 = Reflect.apply(r10, r9, []);
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.trackRun;
              r8 = {taskId: null, ownerChatId: null, deviceId: null, sessionId: null, baselineTurn: null, startedAt: null};
              r11 = r7[10];
              r8.taskId = r11;
              r11 = r7[4];
              r8.ownerChatId = r11;
              r11 = r7[0];
              r8.deviceId = r11;
              r11 = r7[8];
              r8.sessionId = r11;
              r11 = r7[9];
              r8.baselineTurn = r11;
              r11 = r7[11];
              r8.startedAt = r11;
              r7 = r7[5];
              if (r7) { block = 364; continue; }
              r11 = {};
              block = 405; continue;
            case 364:
              handler = 1376;
              r12 = r1[7];
              r7 = {batchId: null, batchTotal: null};
              r13 = r12[5];
              r13 = r13.batchId;
              r7.batchId = r13;
              r12 = r12[5];
              r12 = r12.batchTotal;
              r7.batchTotal = r12;
              r11 = r7;
            case 405:
              handler = 1376;
              r7 = r1[8];
              r15 = r8;
              r14 = r11;
              r11 = H.spread(r15, r14);
              r11 = Reflect.apply(r10, r9, [r8]);
              r10 = r11.catch;
              r8 = make37171(r9);
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.isAppActive;
              r7 = Reflect.apply(r7, r9, []);
              if (!r7) { block = 490; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r8 = r8[15];
              r7 = r7[12];
              r7 = Reflect.apply(r8, r9, [r7]);
            case 490:
              handler = 1376;
              r7 = r1[7];
              r8 = {taskId: null, deviceId: null, sessionId: null, baselineTurn: null, startedAt: null};
              r9 = r7[10];
              r8.taskId = r9;
              r9 = r7[0];
              r8.deviceId = r9;
              r9 = r7[8];
              r8.sessionId = r9;
              r9 = r7[9];
              r8.baselineTurn = r9;
              r9 = r7[11];
              r8.startedAt = r9;
              r9 = r7[5];
              r1[6] = r9;
              r7 = null;
              if (!(r9 == r7)) { block = 564; continue; }
              r7 = {};
              r1[6] = r7;
            case 564:
              handler = 1376;
              r14 = r1[6];
              r15 = r8;
              r7 = H.spread(r15, r14);
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 594:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 613:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 622:
              handler = 1376;
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 714; continue; }
              r7 = r1[7];
              r7[9] = r0;
              r10 = r7[6];
              r9 = r10.sendContent;
              r8 = r7[8];
              r11 = {type: "text", text: null};
              r7 = r7[1];
              r11.text = r7;
              r7 = [];
              r7[0] = r11;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 4;
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 714:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 733:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 742:
              handler = 1376;
              if (r3 === r5) { block = 833; continue; }
              if (r3 === r4) { block = 814; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r9 = r0.sessionId;
              r7[8] = r9;
              r10 = r8[19];
              r9 = r7[6];
              r8 = r7[8];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r1[9] = r6;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 814:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 833:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 842:
              handler = 1376;
              if (r3 === r5) { block = 1157; continue; }
              if (r3 === r4) { block = 1138; continue; }
              r7 = r1[8];
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[3];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r8 = r8.getDeviceApis;
              r12 = Reflect.apply(r8, r7, []);
              r8 = null;
              r9 = r12 == r8;
              r10 = void 0;
              if (r9) { block = 918; continue; }
              r9 = r1[7];
              r11 = r12.get;
              r9 = r9[0];
              r10 = Reflect.apply(r11, r12, [r9]);
            case 918:
              handler = 1376;
              r9 = r1[7];
              r9[6] = r10;
              r10 = r9[6];
              if (r10) { block = 984; continue; }
              r10 = globalThis;
              r12 = H.globalValue("Error");
              r13 = r9[0];
              r10 = H.globalValue("HermesInternal");
              r11 = r10.concat;
              r10 = "device-offline:";
              r15 = Reflect.apply(r11, r10, [r13]);
              r11 = void 0;
              r16 = r11;
              r10 = Reflect.construct(r12, [r15]);
              r10 = H.isObject(r10) ? r10 : r11;
              throw r10;
            case 984:
              handler = 1376;
              r9 = r9[2];
              r11 = r9 == r8;
              r10 = void 0;
              if (r11) { block = 1003; continue; }
              r10 = r9.workspaceId;
            case 1003:
              handler = 1376;
              r9 = r1[7];
              r9 = r9[2];
              if (r10) { block = 1065; continue; }
              r8 = r9 == r8;
              r7 = void 0;
              if (r8) { block = 1029; continue; }
              r7 = r9.cwd;
            case 1029:
              handler = 1376;
              if (r7) { block = 1036; continue; }
              r8 = {};
              block = 1063; continue;
            case 1036:
              handler = 1376;
              r10 = r1[7];
              r7 = {cwd: null};
              r10 = r10[2];
              r10 = r10.cwd;
              r7.cwd = r10;
              r8 = r7;
            case 1063:
              handler = 1376;
              block = 1084; continue;
            case 1065:
              handler = 1376;
              r7 = {workspaceId: null};
              r9 = r9.workspaceId;
              r7.workspaceId = r9;
              r8 = r7;
            case 1084:
              handler = 1376;
              r7 = r1[7];
              r7[7] = r8;
              r9 = r7[6];
              r8 = r9.newSession;
              r7 = r7[7];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1138:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1157:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1166:
              handler = 1376;
              r5 = 1;
              if (r3 === r5) { block = 1367; continue; }
              if (r3 === r4) { block = 1348; continue; }
              r10 = env.p;
              r1[8] = r10;
              r8 = H.scope(null);
              r1[7] = r8;
              r7 = void 0;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 1269; continue; }
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[2];
              r10 = Reflect.apply(r11, r7, [r10]);
              r9 = r10.sourceLocalAgentText;
            case 1269:
              handler = 1376;
              r8[3] = r9;
              r9 = r1[4];
              if (!(r9 === r7)) { block = 1285; continue; }
              r9 = "";
            case 1285:
              handler = 1376;
              r8[4] = r9;
              r9 = r1[5];
              r8[5] = r9;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r8[12] = r7;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1348:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1367:
              handler = 1376;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1376:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 1387:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1422; continue; }
              if (r3 === r4) { block = 1410; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1410:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1422:
              handler = -1;
              throw r0;
            case 1424:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F33284 · ?anon_0_
  function make33284(env) {
    return H.capture(function fn33284(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = null;
              r11 = void 0;
              r10 = true;
              r9 = "running";
              r8 = env.p;
              if (r6 === r7) { block = 485; continue; }
            case 57:
              handler = 457;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 222; continue; }
              if (r5 === r6) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 93; continue; }
              r1[3] = r13;
              block = 129; continue;
            case 93:
              handler = 457;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 116:
              handler = 457;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 125:
              handler = 457;
              r1[3] = r13;
            case 129:
              handler = 457;
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.snapshot;
              r6 = r6.state;
              if (!(r6 === r9)) { block = 203; continue; }
              r16 = r1[1];
              r6 = r1[2];
              r15 = r6[11];
              r14 = r16[0];
              r6 = {state: "stopped", summary: null};
              r16 = r16[0];
              r16 = r16.snapshot;
              r16 = r16.summary;
              r6.summary = r16;
              r6 = Reflect.apply(r15, r11, [r14, r6]);
            case 203:
              handler = 457;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 222:
              handler = 457;
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 429; continue; }
              r1[2] = r8;
              r14 = H.scope(null);
              r1[1] = r14;
              r16 = r1[0];
              r14[0] = r11;
              r15 = r8[5];
              r6 = r15.get;
              r6 = Reflect.apply(r6, r15, [r16]);
              r14[0] = r6;
              if (!r6) { block = 410; continue; }
              r14 = r6.snapshot;
              r14 = r14.state;
              if (!(r14 === r9)) { block = 410; continue; }
              r6.stopping = r10;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.getDeviceApis;
              r17 = Reflect.apply(r14, r11, []);
              r14 = r17 == r12;
              r16 = void 0;
              if (r14) { block = 354; continue; }
              r15 = r17.get;
              r14 = r6.deviceId;
              r16 = Reflect.apply(r15, r17, [r14]);
            case 354:
              handler = 457;
              r1[3] = r5;
              r15 = r16 == r12;
              r14 = void 0;
              if (r15) { block = 383; continue; }
              r15 = r16.stop;
              r6 = r6.sessionId;
              r14 = Reflect.apply(r15, r16, [r6]);
            case 383:
              handler = 457;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 410:
              handler = 457;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 429:
              handler = 457;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 448:
              handler = 457;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 457:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 476; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 476:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 485:
              handler = -1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33285 · ?anon_0_
  function make33285(env) {
    return H.capture(function fn33285(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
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
              if (r0 === r4) { block = 1902; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 0;
              r22 = void 0;
              r21 = false;
              r20 = null;
              r19 = true;
              r18 = globalThis;
              r17 = env.p;
              r16 = "running";
              r15 = "done";
              r14 = 4;
              r13 = "turn-failed";
              r12 = "stopped";
              r11 = 5;
              r10 = "incomplete";
              r9 = "failed";
              r8 = "completed";
              if (r24 === r7) { block = 1868; continue; }
            case 93:
              handler = 1820;
              r2 = r4;
              r1[12] = r4;
              r24 = r1[11];
              if (r23 === r24) { block = 1397; continue; }
              if (r5 === r24) { block = 1353; continue; }
              if (r4 === r24) { block = 1271; continue; }
              if (r7 === r24) { block = 388; continue; }
              if (r14 === r24) { block = 236; continue; }
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 173; continue; }
              r26 = r1[1];
              r25 = r1[2];
              r24 = r1[3];
              H.own(r26, "summary", r0);
              r24 = Reflect.apply(r24, r22, [r25, r26]);
              block = 796; continue;
            case 173:
              handler = 1820;
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 227:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 236:
              handler = 1820;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 325; continue; }
              r26 = r1[4];
              r25 = r1[8];
              r24 = r1[7];
              H.own(r26, "summary", r0);
              r24 = Reflect.apply(r24, r22, [r25, r26]);
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 325:
              handler = 1820;
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 379:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 388:
              handler = 1820;
              if (r3 === r5) { block = 1262; continue; }
              if (r3 === r4) { block = 1208; continue; }
              r24 = r1[6];
              r24[2] = r0;
              r26 = r24[2];
              r25 = r24[0];
              if (r26) { block = 491; continue; }
              r26 = r25.failures;
              r26 = r26 + r5;
              r25.failures = r26;
              r1[9] = r23;
              r26 = r1[6];
              r27 = r1[5];
              r28 = r26[0];
              r28.polling = r21;
              r27 = r27[12];
              r26 = r26[0];
              r26 = Reflect.apply(r27, r22, [r26]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 491:
              handler = 1820;
              r25.failures = r23;
              r25 = r24[2];
              r26 = r25.running;
              r24[3] = r26;
              r25 = r25.turn;
              r24[4] = r25;
              r24 = r24[4];
              if (r24) { block = 580; continue; }
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 580:
              handler = 1820;
              r24 = r1[6];
              r25 = r24[4];
              r25 = r25.turn;
              r24 = r24[0];
              r24 = r24.baselineTurn;
              r25 = r25 > r24;
              if (r25) { block = 668; continue; }
              r24 = r1[6];
              r24 = r24[4];
              r26 = r24.endedAt;
              r24 = typeof r26 === "number";
              if (!(typeof r26 === "number")) { block = 665; continue; }
              r26 = r1[6];
              r27 = r26[4];
              r27 = r27.endedAt;
              r26 = r26[0];
              r26 = r26.startedAt;
              r24 = r27 >= r26;
            case 665:
              handler = 1820;
              r25 = r24;
            case 668:
              handler = 1820;
              r24 = r1[6];
              r24[5] = r25;
              r25 = r24[5];
              if (r25) { block = 733; continue; }
              r1[9] = r23;
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r26 = r25[12];
              r25 = r24[0];
              r25 = Reflect.apply(r26, r22, [r25]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 733:
              handler = 1820;
              r25 = r24[3];
              if (r25) { block = 1158; continue; }
              r25 = r24[4];
              r25 = r25.status;
              if (r25 === r8) { block = 1062; continue; }
              r25 = r1[6];
              r25 = r25[4];
              r25 = r25.status;
              if (r25 === r9) { block = 901; continue; }
              r25 = r1[6];
              r25 = r25[4];
              r25 = r25.status;
              if (r25 === r10) { block = 805; continue; }
            case 796:
              handler = 1820;
              r1[9] = r5;
              block = 1299; continue;
            case 805:
              handler = 1820;
              r25 = r1[6];
              r26 = r1[5];
              r27 = r26[11];
              r1[3] = r27;
              r27 = r25[0];
              r1[2] = r27;
              r27 = {};
              r1[1] = r27;
              H.own(r27, "state", r12);
              r28 = r26[21];
              r27 = r25[1];
              r26 = r25[0];
              r26 = r26.sessionId;
              r25 = r25[0];
              r25 = r25.text;
              r26 = Reflect.apply(r28, r22, [r27, r26, r25]);
              r1[11] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 901:
              handler = 1820;
              r25 = r1[6];
              r26 = r1[5];
              r27 = r26[11];
              r26 = r25[0];
              r25 = r25[4];
              r29 = r25.code;
              if (r29) { block = 932; continue; }
              r29 = r13;
            case 932:
              handler = 1820;
              r25 = {state: "failed", errorCode: null};
              r28 = r1[6];
              r25.errorCode = r29;
              r28 = r28[4];
              r28 = r28.message;
              if (r28) { block = 966; continue; }
              r28 = {};
              block = 992; continue;
            case 966:
              handler = 1820;
              r30 = r1[6];
              r29 = {summary: null};
              r30 = r30[4];
              r30 = r30.message;
              r29.summary = r30;
              r28 = r29;
            case 992:
              handler = 1820;
              r33 = r25;
              r32 = r28;
              r28 = H.spread(r33, r32);
              r25 = Reflect.apply(r27, r22, [r26, r25]);
              r1[9] = r23;
              r25 = r1[6];
              r26 = r1[5];
              r27 = r25[0];
              r27.polling = r21;
              r26 = r26[12];
              r25 = r25[0];
              r25 = Reflect.apply(r26, r22, [r25]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1062:
              handler = 1820;
              r25 = r1[6];
              r26 = r1[5];
              r27 = r26[11];
              r1[7] = r27;
              r27 = r25[0];
              r1[8] = r27;
              r27 = {};
              r1[4] = r27;
              H.own(r27, "state", r15);
              r28 = r26[21];
              r27 = r25[1];
              r26 = r25[0];
              r26 = r26.sessionId;
              r25 = r25[0];
              r25 = r25.text;
              r26 = Reflect.apply(r28, r22, [r27, r26, r25]);
              r1[11] = r14;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1158:
              handler = 1820;
              r1[9] = r23;
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1208:
              handler = 1820;
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1262:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1271:
              handler = 1820;
              r24 = r1[6];
              r1[9] = r5;
              r25 = r24[0];
              r24 = r25.failures;
              r24 = r24 + r5;
              r25.failures = r24;
            case 1299:
              handler = 1820;
              r1[9] = r23;
              r24 = r1[6];
              r25 = r1[5];
              r26 = r24[0];
              r26.polling = r21;
              r25 = r25[12];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r22, [r24]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1353:
              handler = 1820;
              r25 = r1[6];
              r26 = r1[5];
              r24 = r1[10];
              r6 = r24;
              r1[9] = r23;
              r27 = r25[0];
              r27.polling = r21;
              r26 = r26[12];
              r25 = r25[0];
              r25 = Reflect.apply(r26, r22, [r25]);
              throw r24;
            case 1397:
              handler = 1820;
              if (r3 === r5) { block = 1811; continue; }
              if (r3 === r4) { block = 1792; continue; }
              r1[5] = r17;
              r24 = H.scope(null);
              r1[6] = r24;
              r25 = r1[0];
              r24[0] = r25;
              r24[1] = r22;
              r24[2] = r22;
              r24[3] = r22;
              r24[4] = r22;
              r24[5] = r22;
              r26 = r25.snapshot;
              r26 = r26.state;
              if (!(r26 === r16)) { block = 1773; continue; }
              r26 = r25.polling;
              if (r26) { block = 1745; continue; }
              r25.polling = r19;
              r1[9] = r4;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r27 = Reflect.apply(r26, r27, []);
              r26 = r25.startedAt;
              r27 = r27 - r26;
              r26 = r17[4];
              if (r27 >= r26) { block = 1687; continue; }
              r27 = r17[0];
              r26 = r17[1];
              r26 = r26[3];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.getDeviceApis;
              r29 = Reflect.apply(r26, r22, []);
              r26 = r29 == r20;
              r27 = void 0;
              if (r26) { block = 1580; continue; }
              r28 = r29.get;
              r26 = r25.deviceId;
              r27 = Reflect.apply(r28, r29, [r26]);
            case 1580:
              handler = 1820;
              r24[1] = r27;
              if (r27) { block = 1645; continue; }
              r26 = r17[11];
              r24 = {state: "offline", errorCode: "device-offline"};
              r24 = Reflect.apply(r26, r22, [r25, r24]);
              r1[9] = r23;
              r25.polling = r21;
              r24 = r17[12];
              r24 = Reflect.apply(r24, r22, [r25]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1645:
              handler = 1820;
              r26 = r17[17];
              r24 = r25.sessionId;
              r26 = Reflect.apply(r26, r22, [r27, r24]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r26;
              return r24;
            case 1687:
              handler = 1820;
              r26 = r17[11];
              r24 = {state: "timeout", errorCode: "timeout"};
              r24 = Reflect.apply(r26, r22, [r25, r24]);
              r1[9] = r23;
              r25.polling = r21;
              r24 = r17[12];
              r24 = Reflect.apply(r24, r22, [r25]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1745:
              handler = 1820;
              r24 = r17[12];
              r24 = Reflect.apply(r24, r22, [r25]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1773:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1792:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1811:
              handler = 1820;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1820:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[10] = r24;
              r24 = r1[9];
              if (r23 === r24) { block = 1859; continue; }
              if (r5 === r24) { block = 1850; continue; }
              r1[11] = r4;
              block = 93; continue;
            case 1850:
              handler = -1;
              r1[11] = r5;
              block = 93; continue;
            case 1859:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1868:
              handler = -1;
              if (r3 === r5) { block = 1900; continue; }
              if (r3 === r4) { block = 1888; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1888:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1900:
              handler = -1;
              throw r0;
            case 1902:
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

  // F33286 · ?anon_0_
  function make33286(env) {
    return H.capture(function fn33286(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 723; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = 4;
              r8 = true;
              if (r6 === r7) { block = 689; continue; }
            case 51:
              handler = 648;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 522; continue; }
              if (r5 === r6) { block = 469; continue; }
              if (r4 === r6) { block = 450; continue; }
              if (r7 === r6) { block = 244; continue; }
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 212; continue; }
              r6 = r1[2];
              r6[5] = r0;
              r14 = r6[5];
              r13 = r14.find;
              r12 = make37173(r6);
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[6] = r12;
              r6 = r6[6];
              if (r6) { block = 148; continue; }
              r1[4] = r11;
              block = 454; continue;
            case 148:
              handler = 648;
              r6 = r1[2];
              r12 = {running: null, turn: null};
              r13 = r6[6];
              r13 = r13.running;
              r13 = r13 === r8;
              r12.running = r13;
              r6 = r6[6];
              r6 = r6.lastTurn;
              r12.turn = r6;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 212:
              handler = 648;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 235:
              handler = 648;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 244:
              handler = 648;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 418; continue; }
              r6 = r1[2];
              r6[2] = r0;
              r12 = r6[2];
              r14 = r12.items;
              r13 = r14.find;
              r12 = make37172(r6);
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[3] = r12;
              r6 = r6[3];
              if (r6) { block = 310; continue; }
              r1[4] = r11;
              block = 473; continue;
            case 310:
              handler = 648;
              r6 = r1[2];
              r12 = r6[3];
              r12 = r12.lastTurn;
              r6[4] = r12;
              r12 = {running: null, turn: null};
              r13 = r6[3];
              r13 = r13.running;
              r13 = r13 === r8;
              r12.running = r13;
              r13 = r6[4];
              r6 = void 0;
              if (!r13) { block = 391; continue; }
              r13 = r1[2];
              r13 = r13[4];
              r13 = r13.turn;
              r6 = void 0;
              if (!(typeof r13 === "number")) { block = 391; continue; }
              r13 = r1[2];
              r6 = r13[4];
            case 391:
              handler = 648;
              r12.turn = r6;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 418:
              handler = 648;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 441:
              handler = 648;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 450:
              handler = 648;
              r1[4] = r11;
            case 454:
              handler = 648;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 469:
              handler = 648;
              r1[4] = r11;
            case 473:
              handler = 648;
              r6 = r1[2];
              r1[4] = r4;
              r12 = r6[0];
              r6 = r12.sessions;
              r12 = Reflect.apply(r6, r12, []);
              r1[3] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 522:
              handler = 648;
              if (r3 === r5) { block = 639; continue; }
              if (r3 === r4) { block = 620; continue; }
              r6 = H.scope(null);
              r1[2] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r12 = r1[1];
              r6[1] = r12;
              r6[2] = r10;
              r6[3] = r10;
              r6[4] = r10;
              r6[5] = r10;
              r6[6] = r10;
              r1[4] = r5;
              r6 = r13.monitor;
              r12 = Reflect.apply(r6, r13, [r10, r11, r12]);
              r1[3] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 620:
              handler = 648;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 639:
              handler = 648;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 648:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 680; continue; }
              if (r5 === r12) { block = 671; continue; }
              r1[3] = r4;
              block = 51; continue;
            case 671:
              handler = -1;
              r1[3] = r5;
              block = 51; continue;
            case 680:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 689:
              handler = -1;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 709; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 709:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 721:
              handler = -1;
              throw r0;
            case 723:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33287 · ?anon_0_
  function make33287(env) {
    return H.capture(function fn33287(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 323; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 286; continue; }
              handler = 275;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 172; continue; }
              r7 = 1;
              if (r3 === r7) { block = 163; continue; }
              if (r3 === r4) { block = 144; continue; }
              r7 = r1[3];
              r7[0] = r0;
              r9 = r7[0];
              r8 = null;
              r10 = r9 == r8;
              r7 = void 0;
              if (r10) { block = 109; continue; }
              r9 = r9.turn;
              r10 = r9 == r8;
              r7 = void 0;
              if (r10) { block = 109; continue; }
              r7 = r9.turn;
            case 109:
              handler = 275;
              r1[2] = r7;
              if (!(r7 == r8)) { block = 121; continue; }
              r1[2] = r5;
            case 121:
              handler = 275;
              r7 = r1[2];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 275;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 163:
              handler = 275;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 172:
              handler = 275;
              r5 = 1;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r7 = H.scope(null);
              r1[3] = r7;
              r10 = r1[0];
              r9 = r1[1];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[17];
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 247:
              handler = 275;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 266:
              handler = 275;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 275:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 286:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 309; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 309:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 321:
              handler = -1;
              throw r0;
            case 323:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33288 · ?anon_0_
  function make33288(env) {
    return H.capture(function fn33288(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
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
              if (r0 === r4) { block = 936; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = 40;
              r12 = 5;
              r11 = "\n\n";
              r10 = 4000;
              r9 = "assistant";
              r8 = globalThis;
              if (r18 === r7) { block = 902; continue; }
            case 76:
              handler = 841;
              r2 = r4;
              r1[10] = r4;
              r18 = r1[9];
              if (r16 === r18) { block = 689; continue; }
              if (r5 === r18) { block = 631; continue; }
              if (r4 === r18) { block = 543; continue; }
              if (r7 === r18) { block = 251; continue; }
              if (r17 === r18) { block = 231; continue; }
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r18[8] = r0;
              r21 = r19[23];
              r20 = r18[8];
              r19 = r18[2];
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              r18[9] = r19;
              r18 = r18[9];
              if (!r18) { block = 190; continue; }
              r18 = r1[5];
              r20 = r18[3];
              r19 = r20.push;
              r18 = r18[9];
              r18 = Reflect.apply(r19, r20, [r18]);
            case 190:
              handler = 841;
              r1[8] = r16;
              block = 547; continue;
            case 199:
              handler = 841;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 222:
              handler = 841;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 231:
              handler = 841;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r5;
              r19 = r1[3];
              H.close(r19, true);
              throw r18;
            case 251:
              handler = 841;
              if (r3 === r5) { block = 534; continue; }
              if (r3 === r4) { block = 511; continue; }
              r18 = r1[5];
              r18[4] = r0;
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r18 = r18[4];
              r18 = r18.items;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 307; continue; }
              r19 = [];
              block = 320; continue;
            case 307:
              handler = 841;
              r18 = r1[5];
              r18 = r18[4];
              r19 = r18.items;
            case 320:
              handler = 841;
              r18 = r1[5];
              r18[5] = r19;
              r18 = r18[5];
              r1[4] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[4] = r19;
              r1[3] = r18;
            case 350:
              handler = 841;
              r19 = r1[4];
              r18 = r1[3];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[3] = r18;
              if (r18 === r14) { block = 473; continue; }
              r18 = r1[5];
              r1[8] = r7;
              r18[7] = r19;
              r18 = r18[7];
              r18 = r18.role;
              if (!(r18 === r9)) { block = 467; continue; }
              r18 = r1[5];
              r18 = r18[7];
              r18 = r18.text;
              if (!(typeof r18 === "string")) { block = 467; continue; }
              r18 = r1[5];
              r18 = r18[7];
              r19 = r18.text;
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              if (!r18) { block = 467; continue; }
              r19 = r1[5];
              r18 = r19[7];
              r20 = r18.text;
              r18 = r20.trim;
              r18 = Reflect.apply(r18, r20, []);
              r19[6] = r18;
            case 467:
              handler = 841;
              r1[8] = r5;
              block = 350; continue;
            case 473:
              handler = 841;
              r18 = r1[5];
              r19 = r18[6];
              if (!r19) { block = 502; continue; }
              r20 = r18[3];
              r19 = r20.push;
              r18 = r18[6];
              r18 = Reflect.apply(r19, r20, [r18]);
            case 502:
              handler = 841;
              r1[8] = r16;
              block = 635; continue;
            case 511:
              handler = 841;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 534:
              handler = 841;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 543:
              handler = 841;
              r1[8] = r16;
            case 547:
              handler = 841;
              r18 = r1[5];
              r18 = r18[3];
              r18 = r18.length;
              if (r18 === r16) { block = 612; continue; }
              r18 = r1[5];
              r19 = r18[3];
              r18 = r19.join;
              r19 = Reflect.apply(r18, r19, [r11]);
              r18 = r19.slice;
              r19 = Reflect.apply(r18, r19, [r16, r10]);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 612:
              handler = 841;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 631:
              handler = 841;
              r1[8] = r16;
            case 635:
              handler = 841;
              r18 = r1[5];
              r1[8] = r4;
              r20 = r18[0];
              r19 = r20.sessionStopSummary;
              r18 = r18[1];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r12;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 689:
              handler = 841;
              if (r3 === r5) { block = 832; continue; }
              if (r3 === r4) { block = 813; continue; }
              r1[6] = r15;
              r21 = H.scope(null);
              r1[5] = r21;
              r20 = r1[0];
              r21[0] = r20;
              r19 = r1[1];
              r21[1] = r19;
              r18 = r1[2];
              r21[2] = r18;
              r21[4] = r14;
              r21[5] = r14;
              r21[6] = r14;
              r21[7] = r14;
              r21[8] = r14;
              r21[9] = r14;
              r18 = [];
              r21[3] = r18;
              r1[8] = r5;
              r18 = r20.messages;
              r19 = Reflect.apply(r18, r20, [r19, r14, r13]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 813:
              handler = 841;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 832:
              handler = 841;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 841:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[8];
              if (r16 === r18) { block = 893; continue; }
              if (r5 === r18) { block = 884; continue; }
              if (r4 === r18) { block = 875; continue; }
              r1[9] = r17;
              block = 76; continue;
            case 875:
              handler = -1;
              r1[9] = r4;
              block = 76; continue;
            case 884:
              handler = -1;
              r1[9] = r5;
              block = 76; continue;
            case 893:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 902:
              handler = -1;
              if (r3 === r5) { block = 934; continue; }
              if (r3 === r4) { block = 922; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 922:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 934:
              handler = -1;
              throw r0;
            case 936:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37171
  function make37171(env) {
    return H.capture(function fn37171() {
      return void 0;
    }, env);
  }

  // F37172
  function make37172(env) {
    return H.capture(function fn37172(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  // F37173
  function make37173(env) {
    return H.capture(function fn37173(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  return make2137(void 0);
};
