// Metro 1229 · actionTraceNow
module.exports = function(H) {
  // F1230
  function make1230(env) {
    return H.capture(function module1229(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[24] = make9413(void 0);
      const fn_actionTraceNow = make9414(scope);
      scope[25] = fn_actionTraceNow;
      scope[26] = make9415(scope);
      scope[27] = make9416(scope);
      scope[28] = make9417(scope);
      scope[29] = make9418(scope);
      const fn_stopActionTrace = make9422(scope);
      scope[30] = fn_stopActionTrace;
      const fn_flushActionTrace = make9423(scope);
      scope[31] = fn_flushActionTrace;
      scope[32] = make9424(scope);
      const fn_traceMark = make9428(scope);
      scope[33] = fn_traceMark;
      const fn_actionTraceBatch = make9433(scope);
      scope[34] = fn_actionTraceBatch;
      const fn_flushActionTraceBatches = make9434(scope);
      scope[35] = fn_flushActionTraceBatches;
      const fn_actionLineText = make9443(void 0);
      scope[36] = fn_actionLineText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACTION_SLOW_MS = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make9445(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ACTION_TRACE_TARGETS", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make9446(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "ACTION_TRACE_TARGET_LABELS", value3]);
      exports.actionLineText = fn_actionLineText;
      exports.actionTraceActive = make9426(scope);
      exports.actionTraceBatch = fn_actionTraceBatch;
      exports.actionTraceContext = make9429(scope);
      exports.actionTraceGeneration = make9412(scope);
      exports.actionTraceLate = make9435(scope);
      exports.actionTraceNow = fn_actionTraceNow;
      exports.actionTraceStartedAt = make9427(scope);
      exports.actionTraceStats = make9440(scope);
      exports.actionTraceTail = make9441(scope);
      exports.actionTraceTargetEnabled = make9411(scope);
      exports.actionTraceTargets = make9410(scope);
      exports.actionTraceText = make9444(scope);
      exports.actionTraceUi = make9436(scope);
      exports.beginActionRequest = make9437(scope);
      exports.beginActionWork = make9430(scope);
      exports.clearActionTrace = make9439(scope);
      exports.endActionPhase = make9432(scope);
      exports.endActionRequest = make9438(scope);
      exports.endActionWork = make9431(scope);
      exports.finishActionTrace = make9425(scope);
      exports.flushActionTrace = fn_flushActionTrace;
      exports.flushActionTraceBatches = fn_flushActionTraceBatches;
      exports.registerActionTraceDriver = make9419(scope);
      exports.startActionTrace = make9421(scope);
      exports.stopActionTrace = fn_stopActionTrace;
      exports.subscribeActionTrace = make9442(scope);
      exports.subscribeActionTraceState = make9420(scope);
      exports.traceMark = fn_traceMark;
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value6;
      const value7 = dependencies[0];
      const imported3 = metroRequire(value7);
      const get_ACTION_TRACE_TARGETS = imported3.ACTION_TRACE_TARGETS;
      scope[3] = get_ACTION_TRACE_TARGETS;
      scope[4] = 6000;
      scope[5] = 250;
      exports.ACTION_SLOW_MS = 16;
      scope[6] = 16;
      scope[7] = false;
      scope[8] = 0;
      scope[9] = 0;
      scope[10] = 0;
      scope[11] = 0;
      scope[12] = 0;
      scope[13] = 0;
      const value8 = [];
      scope[14] = value8;
      const value9 = {device: "", screen: "", runtime: "", app: ""};
      scope[15] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[16] = value11;
      const global_Set2 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[17] = value13;
      const global_Set3 = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[18] = value15;
      const global_Map = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[19] = value17;
      const global_Map2 = H.globalValue("Map");
      const value18 = Reflect.construct(global_Map2, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[20] = value19;
      const global_Map3 = H.globalValue("Map");
      const value20 = Reflect.construct(global_Map3, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[21] = value21;
      scope[22] = null;
      scope[23] = null;
      return void 0;
    }, env);
  }

  // F9410 · actionTraceTargets
  function make9410(env) {
    return H.capture(function actionTraceTargets() {
      return env[3];
    }, env);
  }

  // F9411 · actionTraceTargetEnabled
  function make9411(env) {
    return H.capture(function actionTraceTargetEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[7];
      if (r0) {
        r3 = arg1;
        r2 = r1[3];
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F9412 · actionTraceGeneration
  function make9412(env) {
    return H.capture(function actionTraceGeneration() {
      return env[11];
    }, env);
  }

  // F9413 · clock
  function make9413(env) {
    return H.capture(function clock() {
      const global_performance = H.globalValue("performance");
      const get_now = global_performance.now;
      return Reflect.apply(get_now, global_performance, []);
    }, env);
  }

  // F9414 · actionTraceNow
  function make9414(env) {
    return H.capture(function actionTraceNow() {
      const global_performance = H.globalValue("performance");
      const get_now = global_performance.now;
      const value = Reflect.apply(get_now, global_performance, []);
      const value2 = env[10];
      return value - value2;
    }, env);
  }

  // F9415 · notify
  function make9415(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[16];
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

  // F9416 · stopNotifyTimer
  function make9416(env) {
    return H.capture(function stopNotifyTimer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[22];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[22];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2[22] = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9417 · push
  function make9417(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r8 = arg1;
      r9 = r8.tag;
      r7 = r8.detail;
      r10 = r6[0];
      r5 = r6[1];
      r5 = r5[0];
      r1 = void 0;
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.actionTraceScope;
      r10 = Reflect.apply(r5, r1, [r9, r7]);
      r2 = null;
      r5 = r10 === r2;
      if (!(r5)) {
        r7 = "drawers";
        if (!(r10 === r7)) {
          r9 = r6[3];
          r7 = r9.includes;
          r7 = Reflect.apply(r7, r9, [r10]);
        } else {
          r11 = r6[3];
          r10 = r11.some;
          r9 = make21984(r1);
          r7 = Reflect.apply(r10, r11, [r9]);
        }
        r5 = r7;
      }
      if (!(r5)) {
        return r1;
      }
      r7 = r6[14];
      r5 = r7.push;
      r5 = Reflect.apply(r5, r7, [r8]);
      r5 = r6[14];
      r5 = r5.length;
      r3 = r6[4];
      if (!(!(r5 > r3))) {
        r4 = r6[13];
        r5 = r6[14];
        r5 = r5.length;
        r0 = r5 - r3;
        r0 = r4 + r0;
        r6[13] = r0;
        r7 = r6[14];
        r5 = r7.slice;
        r0 = -6000;
        r5 = Reflect.apply(r5, r7, [r0]);
        r6[14] = r5;
      }
      r5 = r6[22];
      if (!(!(r5 === r2))) {
        r5 = globalThis;
        r7 = H.globalValue("setTimeout");
        r2 = r6[5];
        r5 = make21985(r6);
        r5 = Reflect.apply(r7, r1, [r5, r2]);
        r6[22] = r5;
        return r1;
      }
      return r1;
    }, env);
  }

  // F9418 · stateChanged
  function make9418(env) {
    return H.capture(function stateChanged() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 42; continue; }
              handler = 35;
              r4 = Reflect.apply(r4, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 42:
              handler = -1;
              r1 = r1[26];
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

  // F9419 · registerActionTraceDriver
  function make9419(env) {
    return H.capture(function registerActionTraceDriver(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r5 = r2[18];
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = r2[7];
      if (r0) {
        r2 = r3.start;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = make21986(r1);
      return r1;
    }, env);
  }

  // F9420 · subscribeActionTraceState
  function make9420(env) {
    return H.capture(function subscribeActionTraceState(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[17];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21987(scope);
    }, env);
  }

  // F9421 · startActionTrace
  function make9421(env) {
    return H.capture(function startActionTrace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arguments[1];
              r0 = void 0;
              if (!(r3 === r0)) { block = 35; continue; }
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[0];
              r2 = Reflect.apply(r4, r0, [r2]);
              r3 = r2.ACTION_TRACE_TARGETS;
            case 35:
              handler = -1;
              r2 = H.scope(null);
              r2[0] = r3;
              r5 = void 0;
              r4 = void 0;
              r6 = r1[23];
              if (r6) { block = 465; continue; }
              r3 = r3.length;
              if (!r3) { block = 465; continue; }
              r6 = r1[0];
              r3 = r1[1];
              r3 = r3[0];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.ACTION_TRACE_TARGETS;
              r3 = r6.filter;
              r2 = make21988(r2);
              r2 = Reflect.apply(r3, r6, [r2]);
              r1[3] = r2;
              r6 = r1[18];
              r2 = r6;
              r3 = H.begin(r2);
            case 122:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 155; continue; }
              handler = 148;
              r6 = r7.stop;
              r6 = Reflect.apply(r6, r7, []);
              block = 122; continue;
            case 148:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 155:
              handler = -1;
              r2 = arg1;
              r3 = r1[27];
              r3 = Reflect.apply(r3, r0, []);
              r3 = true;
              r1[7] = r3;
              r6 = r1[11];
              r3 = 1;
              r3 = r6 + r3;
              r1[11] = r3;
              r3 = globalThis;
              r6 = H.globalValue("Date");
              r3 = r6.now;
              r3 = Reflect.apply(r3, r6, []);
              r1[8] = r3;
              r3 = r1[24];
              r3 = Reflect.apply(r3, r0, []);
              r1[10] = r3;
              r3 = 0;
              r1[9] = r3;
              r6 = [];
              r1[14] = r6;
              r1[13] = r3;
              r1[12] = r3;
              r6 = r1[19];
              r3 = r6.clear;
              r3 = Reflect.apply(r3, r6, []);
              r6 = r1[20];
              r3 = r6.clear;
              r3 = Reflect.apply(r3, r6, []);
              r1[15] = r2;
              r6 = r1[21];
              r2 = r6;
              r3 = H.begin(r2);
            case 284:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 413; continue; }
              handler = 406;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 326; continue; }
              r8 = r10;
            case 326:
              handler = 406;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 359; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 359; continue; }
              r8 = r10;
              r7 = r9;
            case 359:
              handler = 406;
              r4 = r8;
              if (r7) { block = 368; continue; }
              H.close(r6, false);
            case 368:
              handler = 406;
              r7 = r1[28];
              r6 = {at: 0, tag: null};
              r8 = r5;
              r6.tag = r8;
              r11 = r4;
              r12 = r6;
              r8 = H.spread(r12, r11);
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 284; continue;
            case 406:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 413:
              handler = -1;
              r2 = r1[29];
              r2 = Reflect.apply(r2, r0, []);
              r3 = r1[18];
              r1 = r3;
              r2 = H.begin(r1);
            case 431:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r3 = r2;
              if (r3 === r0) { block = 463; continue; }
              handler = 456;
              r3 = r4.start;
              r3 = Reflect.apply(r3, r4, []);
              block = 431; continue;
            case 456:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 463:
              handler = -1;
              return r0;
            case 465:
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

  // F9422 · stopActionTrace
  function make9422(env) {
    return H.capture(function stopActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[7];
              r0 = void 0;
              if (r2) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r2 = r1[35];
              r2 = Reflect.apply(r2, r0, []);
              r2 = globalThis;
              r3 = H.globalValue("Date");
              r2 = r3.now;
              r2 = Reflect.apply(r2, r3, []);
              r1[9] = r2;
              r2 = false;
              r1[7] = r2;
              r4 = r1[18];
              r2 = r4;
              r3 = H.begin(r2);
            case 59:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 92; continue; }
              handler = 85;
              r4 = r5.stop;
              r4 = Reflect.apply(r4, r5, []);
              block = 59; continue;
            case 85:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 92:
              handler = -1;
              r2 = r1[27];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[29];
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

  // F9423 · flushActionTrace
  function make9423(env) {
    return H.capture(function flushActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F9424 · _flushActionTrace
  function make9424(env) {
    return H.capture(function _flushActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21989(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F9425 · finishActionTrace
  function make9425(env) {
    return H.capture(function finishActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[23];
      if (!(r2)) {
        r3 = r4[31];
        r0 = true;
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r0]);
        r5 = r6.finally;
        r3 = make21990(r4);
        r3 = Reflect.apply(r5, r6, [r3]);
        r4[23] = r3;
        return r3;
      }
      return r2;
    }, env);
  }

  // F9426 · actionTraceActive
  function make9426(env) {
    return H.capture(function actionTraceActive() {
      return env[7];
    }, env);
  }

  // F9427 · actionTraceStartedAt
  function make9427(env) {
    return H.capture(function actionTraceStartedAt() {
      return env[8];
    }, env);
  }

  // F9428 · traceMark
  function make9428(env) {
    return H.capture(function traceMark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[1];
            r1 = void 0;
            if (!(r7 === r1)) { block = 11; continue; }
            r7 = 0;
          case 11:
            r6 = arguments[2];
            if (!(r6 === r1)) { block = 20; continue; }
            r6 = 0;
          case 20:
            r9 = env;
            r2 = r9[7];
            if (!r2) { block = 125; continue; }
            r8 = arg1;
            r5 = arguments[3];
            r4 = r9[0];
            r3 = r9[1];
            r3 = r3[0];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.actionTraceScope;
            r11 = Reflect.apply(r3, r1, [r8, r5]);
            r2 = null;
            r3 = r11 === r2;
            if (r3) { block = 122; continue; }
            r4 = "drawers";
            if (r11 === r4) { block = 100; continue; }
            r10 = r9[3];
            r4 = r10.includes;
            r4 = Reflect.apply(r4, r10, [r11]);
            block = 119; continue;
          case 100:
            r12 = r9[3];
            r11 = r12.some;
            r10 = make21984(r1);
            r4 = Reflect.apply(r11, r12, [r10]);
          case 119:
            r3 = r4;
          case 122:
            if (r3) { block = 127; continue; }
          case 125:
            return r1;
          case 127:
            r4 = r9[28];
            r3 = {at: null, tag: null, a: null, b: null, detail: null};
            r10 = globalThis;
            r11 = H.globalValue("performance");
            r10 = r11.now;
            r10 = Reflect.apply(r10, r11, []);
            r9 = r9[10];
            r9 = r10 - r9;
            r3.at = r9;
            r3.tag = r8;
            r3.a = r7;
            r3.b = r6;
            r3.detail = r5;
            r2 = Reflect.apply(r4, r1, [r3]);
            return r1;
        }
      }
    }, env);
  }

  // F9429 · actionTraceContext
  function make9429(env) {
    return H.capture(function actionTraceContext(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[2];
            r2 = void 0;
            if (!(r7 === r2)) { block = 11; continue; }
            r7 = 0;
          case 11:
            r6 = arguments[3];
            if (!(r6 === r2)) { block = 20; continue; }
            r6 = 0;
          case 20:
            r3 = env;
            r5 = arg1;
            r10 = r3[21];
            r4 = r10.get;
            r8 = Reflect.apply(r4, r10, [r5]);
            r1 = null;
            r1 = r8 == r1;
            r9 = void 0;
            if (r1) { block = 56; continue; }
            r9 = r8.detail;
          case 56:
            r4 = arg2;
            if (!(r9 === r4)) { block = 83; continue; }
            r9 = r8.a;
            if (!(r9 === r7)) { block = 83; continue; }
            r8 = r8.b;
            if (r8 === r6) { block = 140; continue; }
          case 83:
            r9 = r10.set;
            r8 = {detail: null, a: null, b: null};
            r8.detail = r4;
            r8.a = r7;
            r8.b = r6;
            r8 = Reflect.apply(r9, r10, [r5, r8]);
            r3 = r3[33];
            r15 = void 0;
            r14 = r5;
            r13 = r7;
            r12 = r6;
            r11 = r4;
            r1 = Reflect.apply(r3, r15, [r14, r13, r12, r11]);
            return r2;
          case 140:
            return r2;
        }
      }
    }, env);
  }

  // F9430 · beginActionWork
  function make9430(env) {
    return H.capture(function beginActionWork(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[7];
            r2 = null;
            if (!r1) { block = 83; continue; }
            r6 = arg1;
            if (!r6) { block = 37; continue; }
            r5 = r4[3];
            r3 = r5.includes;
            r3 = Reflect.apply(r3, r5, [r6]);
            r2 = null;
            if (!r3) { block = 83; continue; }
          case 37:
            r3 = {run: null, at: null};
            r0 = r4[11];
            r3.run = r0;
            r5 = globalThis;
            r6 = H.globalValue("performance");
            r5 = r6.now;
            r5 = Reflect.apply(r5, r6, []);
            r4 = r4[10];
            r4 = r5 - r4;
            r3.at = r4;
            r2 = r3;
          case 83:
            return r2;
        }
      }
    }, env);
  }

  // F9431 · endActionWork
  function make9431(env) {
    return H.capture(function endActionWork(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = arguments[2];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = 0;
      }
      r3 = env;
      r1 = r3[7];
      if (r1) {
        r8 = arg2;
        if (r8) {
          r4 = r8.run;
          r1 = r3[11];
          if (!(!(r4 === r1))) {
            r9 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.actionTraceScope;
            r10 = Reflect.apply(r4, r2, [r9, r2]);
            r1 = null;
            r4 = r10 === r1;
            if (!(r4)) {
              r5 = "drawers";
              if (!(r10 === r5)) {
                r7 = r3[3];
                r5 = r7.includes;
                r5 = Reflect.apply(r5, r7, [r10]);
              } else {
                r11 = r3[3];
                r10 = r11.some;
                r7 = make21984(r2);
                r5 = Reflect.apply(r10, r11, [r7]);
              }
              r4 = r5;
            }
            if (r4) {
              r7 = globalThis;
              r10 = H.globalValue("Math");
              r5 = r10.max;
              r11 = H.globalValue("performance");
              r4 = r11.now;
              r11 = Reflect.apply(r4, r11, []);
              r4 = r3[10];
              r11 = r11 - r4;
              r4 = r8.at;
              r4 = r11 - r4;
              r0 = 0;
              r5 = Reflect.apply(r5, r10, [r0, r4]);
              r4 = r3[34];
              r1 = Reflect.apply(r4, r2, [r9, r6, r5]);
              r1 = r3[6];
              if (!(!(r5 >= r1))) {
                r4 = r3[28];
                r3 = {at: null, tag: null, a: null, b: 0, ms: null};
                r8 = r8.at;
                r3.at = r8;
                r7 = H.globalValue("HermesInternal");
                r8 = r7.concat;
                r7 = "slow:";
                r7 = Reflect.apply(r8, r7, [r9]);
                r3.tag = r7;
                r3.a = r6;
                r3.ms = r5;
                r1 = Reflect.apply(r4, r2, [r3]);
              }
              return r2;
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F9432 · endActionPhase
  function make9432(env) {
    return H.capture(function endActionPhase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arguments[2];
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r9 = 0;
      }
      r7 = env;
      r2 = r7[7];
      if (r2) {
        r6 = arg2;
        if (r6) {
          r3 = r6.run;
          r2 = r7[11];
          if (!(!(r3 === r2))) {
            r12 = arg1;
            r4 = r7[0];
            r3 = r7[1];
            r3 = r3[0];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.actionTraceScope;
            r8 = Reflect.apply(r3, r1, [r12, r1]);
            r2 = null;
            r3 = r8 === r2;
            if (!(r3)) {
              r4 = "drawers";
              if (!(r8 === r4)) {
                r5 = r7[3];
                r4 = r5.includes;
                r4 = Reflect.apply(r4, r5, [r8]);
              } else {
                r10 = r7[3];
                r8 = r10.some;
                r5 = make21984(r1);
                r4 = Reflect.apply(r8, r10, [r5]);
              }
              r3 = r4;
            }
            if (r3) {
              r5 = arguments[3];
              r4 = r7[28];
              r3 = {at: null, tag: null, a: null, b: 0, ms: null, detail: null};
              r8 = r6.at;
              r3.at = r8;
              r8 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r11 = r10.concat;
              r10 = "phase:";
              r10 = Reflect.apply(r11, r10, [r12]);
              r3.tag = r10;
              r3.a = r9;
              r9 = H.globalValue("performance");
              r8 = r9.now;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7[10];
              r7 = r8 - r7;
              r6 = r6.at;
              r6 = r7 - r6;
              r3.ms = r6;
              r3.detail = r5;
              r2 = Reflect.apply(r4, r1, [r3]);
              return r1;
            }
          }
        }
      }
      return r1;
    }, env);
  }

  // F9433 · actionTraceBatch
  function make9433(env) {
    return H.capture(function actionTraceBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[1];
            r1 = void 0;
            if (!(r7 === r1)) { block = 11; continue; }
            r7 = 0;
          case 11:
            r9 = arguments[2];
            if (!(r9 === r1)) { block = 20; continue; }
            r9 = 0;
          case 20:
            r8 = env;
            r2 = r8[7];
            if (!r2) { block = 122; continue; }
            r6 = arg1;
            r4 = r8[0];
            r3 = r8[1];
            r3 = r3[0];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.actionTraceScope;
            r10 = Reflect.apply(r3, r1, [r6, r1]);
            r2 = null;
            r3 = r10 === r2;
            if (r3) { block = 119; continue; }
            r4 = "drawers";
            if (r10 === r4) { block = 97; continue; }
            r5 = r8[3];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r10]);
            block = 116; continue;
          case 97:
            r11 = r8[3];
            r10 = r11.some;
            r5 = make21984(r1);
            r4 = Reflect.apply(r10, r11, [r5]);
          case 116:
            r3 = r4;
          case 119:
            if (r3) { block = 124; continue; }
          case 122:
            return r1;
          case 124:
            r5 = r8[19];
            r3 = r5.get;
            r4 = Reflect.apply(r3, r5, [r6]);
            if (!(r4 == r2)) { block = 184; continue; }
            r3 = {at: null, count: 0, units: 0, total: 0, worst: 0};
            r10 = globalThis;
            r11 = H.globalValue("performance");
            r10 = r11.now;
            r10 = Reflect.apply(r10, r11, []);
            r8 = r8[10];
            r8 = r10 - r8;
            r3.at = r8;
            r4 = r3;
          case 184:
            r3 = r4.count;
            r0 = 1;
            r3 = r3 + r0;
            r4.count = r3;
            r3 = r4.units;
            r3 = r3 + r7;
            r4.units = r3;
            r3 = r4.total;
            r3 = r3 + r9;
            r4.total = r3;
            r3 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r3 = r4.worst;
            r3 = Reflect.apply(r7, r8, [r3, r9]);
            r4.worst = r3;
            r3 = r5.set;
            r3 = Reflect.apply(r3, r5, [r6, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F9434 · flushActionTraceBatches
  function make9434(env) {
    return H.capture(function flushActionTraceBatches() {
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
              r0 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = r1[7];
              if (r2) { block = 18; continue; }
              return r0;
            case 18:
              handler = -1;
              r2 = r1[25];
              r10 = Reflect.apply(r2, r0, []);
              r2 = r1[19];
              r9 = r2;
              r3 = H.begin(r9);
              r8 = globalThis;
              r7 = "batch:";
              r6 = 1;
              r5 = "ms";
              r4 = "ms max=";
              r2 = "work=";
            case 63:
              handler = -1;
              r13 = r9;
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r13 = r3;
              if (r13 === r0) { block = 312; continue; }
              handler = 305;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r0;
              r15 = void 0;
              if (r14) { block = 108; continue; }
              r15 = r17;
            case 108:
              handler = 305;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 141; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r0;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 141; continue; }
              r15 = r17;
              r14 = r16;
            case 141:
              handler = 305;
              r11 = r15;
              if (r14) { block = 150; continue; }
              H.close(r13, false);
            case 150:
              handler = 305;
              r14 = r1[28];
              r13 = {at: null, tag: null, a: null, b: null, ms: null, detail: null};
              r15 = r11;
              r16 = r15.at;
              r13.at = r16;
              r17 = r12;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r7, [r17]);
              r13.tag = r16;
              r16 = r15.count;
              r13.a = r16;
              r16 = r15.units;
              r13.b = r16;
              r16 = r15.at;
              r16 = r10 - r16;
              r13.ms = r16;
              r17 = r15.total;
              r16 = r17.toFixed;
              r17 = Reflect.apply(r16, r17, [r6]);
              r16 = r15.worst;
              r15 = r16.toFixed;
              r19 = Reflect.apply(r15, r16, [r6]);
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r22 = r2;
              r21 = r17;
              r20 = r4;
              r18 = r5;
              r15 = Reflect.apply(r15, r22, [r21, r20, r19, r18]);
              r13.detail = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 63; continue;
            case 305:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 312:
              handler = -1;
              r2 = r1[19];
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F9435 · actionTraceLate
  function make9435(env) {
    return H.capture(function actionTraceLate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r0 = r2[7];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r5 = arg1;
      r4 = arg2;
      r6 = arg3;
      r3 = r2[28];
      r2 = {at: null, tag: "js:late", a: null, b: null, ms: null};
      r2.at = r5;
      r7 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.round;
      r7 = r4 - r5;
      r7 = r7 - r6;
      r7 = Reflect.apply(r8, r9, [r7]);
      r2.a = r7;
      r2.b = r6;
      r4 = r4 - r5;
      r2.ms = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F9436 · actionTraceUi
  function make9436(env) {
    return H.capture(function actionTraceUi(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r12 = arguments[3];
      r2 = void 0;
      if (!(!(r12 === r2))) {
        r12 = 0;
      }
      r11 = arguments[4];
      if (!(!(r11 === r2))) {
        r11 = 0;
      }
      r10 = arguments[5];
      if (!(!(r10 === r2))) {
        r10 = 0;
      }
      r18 = env;
      r3 = r18[7];
      if (r3) {
        r7 = arg1;
        r6 = r18[8];
        if (!(!(r7 === r6))) {
          r13 = arg3;
          r17 = arguments[6];
          r7 = r18[0];
          r6 = r18[1];
          r6 = r6[0];
          r6 = Reflect.apply(r7, r2, [r6]);
          r6 = r6.actionTraceScope;
          r9 = Reflect.apply(r6, r2, [r13, r17]);
          r4 = null;
          r6 = r9 === r4;
          if (!(r6)) {
            r7 = "drawers";
            if (!(r9 === r7)) {
              r8 = r18[3];
              r7 = r8.includes;
              r7 = Reflect.apply(r7, r8, [r9]);
            } else {
              r14 = r18[3];
              r9 = r14.some;
              r8 = make21984(r2);
              r7 = Reflect.apply(r9, r14, [r8]);
            }
            r6 = r7;
          }
          if (r6) {
            r6 = "ui:gap";
            r3 = r13 === r6;
            r9 = r3;
            if (!(r9)) {
              r6 = "native:ui-gap";
              r9 = r13 === r6;
            }
            if (!(r9)) {
              r7 = r13.startsWith;
              r6 = "native:media:";
              r6 = Reflect.apply(r7, r13, [r6]);
              if (r6) {
                r0 = 0;
                r6 = r10 > r0;
              }
              r9 = r6;
            }
            r21 = arg2;
            r7 = arguments[7];
            r16 = r7;
            if (!(!(r16 == r4))) {
              r6 = 0;
              if (r9) {
                r6 = r10;
              }
              r16 = r21 + r6;
            }
            r15 = "";
            r14 = r15;
            if (r3) {
              r14 = r15;
              if (!(r7 === r2)) {
                r6 = globalThis;
                r19 = H.globalValue("Math");
                r8 = r19.max;
                r7 = r7 - r21;
                r7 = r7 - r10;
                r0 = 0;
                r8 = Reflect.apply(r8, r19, [r0, r7]);
                r7 = r8.toFixed;
                r19 = Reflect.apply(r7, r8, [r0]);
                r6 = H.globalValue("HermesInternal");
                r8 = r6.concat;
                r7 = "ms ";
                r6 = "buffered=";
                r14 = Reflect.apply(r8, r6, [r19, r7]);
              }
            }
            r7 = r18[28];
            r6 = {at: null, tag: null, a: null, b: null, ms: null, detail: null};
            r8 = globalThis;
            r20 = H.globalValue("Math");
            r19 = r20.max;
            r18 = r18[8];
            r18 = r21 - r18;
            r0 = 0;
            r18 = Reflect.apply(r19, r20, [r0, r18]);
            r6.at = r18;
            r6.tag = r13;
            r6.a = r12;
            r6.b = r11;
            r11 = void 0;
            if (r9) {
              r11 = r10;
            }
            r6.ms = r11;
            r13 = r15;
            if (r17) {
              r11 = H.globalValue("HermesInternal");
              r12 = r11.concat;
              r11 = " ";
              r13 = Reflect.apply(r12, r15, [r17, r11]);
            }
            r12 = r15;
            if (!(r9)) {
              r12 = r15;
              if (r10) {
                r9 = r10.toFixed;
                r1 = 1;
                r17 = Reflect.apply(r9, r10, [r1]);
                r9 = H.globalValue("HermesInternal");
                r11 = r9.concat;
                r10 = "ms ";
                r9 = "elapsed=";
                r12 = Reflect.apply(r11, r9, [r17, r10]);
              }
            }
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r17 = H.globalValue("Date");
            r9 = r17.now;
            r9 = Reflect.apply(r9, r17, []);
            r9 = r9 - r16;
            r10 = Reflect.apply(r10, r11, [r0, r9]);
            r9 = r10.toFixed;
            r23 = Reflect.apply(r9, r10, [r0]);
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r22 = "ms";
            r24 = "jsQueue=";
            r28 = r15;
            r27 = r13;
            r26 = r12;
            r25 = r14;
            r8 = Reflect.apply(r10, r28, [r27, r26, r25, r24, r23, r22]);
            r6.detail = r8;
            r3 = Reflect.apply(r7, r2, [r6]);
            return r2;
          }
        }
      }
      return r2;
    }, env);
  }

  // F9437 · beginActionRequest
  function make9437(env) {
    return H.capture(function beginActionRequest(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r2 = r4[7];
      r1 = null;
      r5 = null;
      if (r2) {
        r3 = {run: null, at: null};
        r2 = r4[11];
        r3.run = r2;
        r6 = globalThis;
        r7 = H.globalValue("performance");
        r6 = r7.now;
        r7 = Reflect.apply(r6, r7, []);
        r6 = r4[10];
        r6 = r7 - r6;
        r3.at = r6;
        r5 = r3;
      }
      if (!(r5)) {
        return r1;
      }
      r11 = arg1;
      r14 = arg2;
      r12 = arg3;
      r3 = {};
      r16 = r3;
      r15 = r5;
      r5 = H.spread(r16, r15);
      r1 = r4[12];
      r0 = H.inc(r1);
      r4[12] = r0;
      H.own(r3, "id", r0);
      r5 = "net";
      H.own(r3, "tag", r5);
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r8 = r5.concat;
      r13 = " #";
      r15 = " ";
      r17 = "";
      r16 = r11;
      r5 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      H.own(r3, "detail", r5);
      r6 = r4[20];
      r7 = r6.set;
      r5 = r3.id;
      r5 = Reflect.apply(r7, r6, [r5, r3]);
      r5 = r4[28];
      r4 = {at: null, tag: "net:start", a: null, b: null, detail: null};
      r7 = r3.at;
      r4.at = r7;
      r7 = r3.id;
      r4.a = r7;
      r6 = r6.size;
      r4.b = r6;
      r6 = r3.detail;
      r4.detail = r6;
      r1 = void 0;
      r1 = Reflect.apply(r5, r1, [r4]);
      return r3;
    }, env);
  }

  // F9438 · endActionRequest
  function make9438(env) {
    return H.capture(function endActionRequest(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = arguments[2];
      r1 = void 0;
      if (!(!(r10 === r1))) {
        r10 = "";
      }
      r6 = env;
      r0 = r6[7];
      if (r0) {
        r5 = arg1;
        if (r5) {
          r2 = r5.run;
          r0 = r6[11];
          if (!(!(r2 === r0))) {
            r4 = r6[20];
            r3 = r4.delete;
            r2 = r5.id;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) {
              r4 = arg2;
              r3 = r6[28];
              r2 = {at: null, tag: "net:request", a: null, b: null, ms: null, detail: null};
              r7 = r5.at;
              r2.at = r7;
              r7 = r5.id;
              r2.a = r7;
              r2.b = r4;
              r4 = globalThis;
              r8 = H.globalValue("performance");
              r7 = r8.now;
              r7 = Reflect.apply(r7, r8, []);
              r6 = r6[10];
              r7 = r7 - r6;
              r6 = r5.at;
              r6 = r7 - r6;
              r2.ms = r6;
              r7 = r5.detail;
              r6 = "";
              r5 = r6;
              if (r10) {
                r8 = H.globalValue("HermesInternal");
                r9 = r8.concat;
                r8 = " error=";
                r5 = Reflect.apply(r9, r8, [r10]);
              }
              r4 = H.globalValue("HermesInternal");
              r4 = r4.concat;
              r4 = Reflect.apply(r4, r6, [r7, r5]);
              r2.detail = r4;
              r0 = Reflect.apply(r3, r1, [r2]);
              return r1;
            }
          }
        }
      }
      return r1;
    }, env);
  }

  // F9439 · clearActionTrace
  function make9439(env) {
    return H.capture(function clearActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[22];
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3[22];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r3[22] = r1;
      }
      r4 = [];
      r3[14] = r4;
      r0 = 0;
      r3[13] = r0;
      r5 = r3[19];
      r4 = r5.clear;
      r4 = Reflect.apply(r4, r5, []);
      r5 = r3[20];
      r4 = r5.clear;
      r4 = Reflect.apply(r4, r5, []);
      r1 = r3[7];
      if (!(r1)) {
        r3[8] = r0;
        r3[9] = r0;
      }
      r3 = r3[26];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F9440 · actionTraceStats
  function make9440(env) {
    return H.capture(function actionTraceStats() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = {count: null, dropped: null, liveMs: null};
      r3 = r4[14];
      r3 = r3.length;
      r2.count = r3;
      r1 = r4[13];
      r2.dropped = r1;
      r1 = r4[7];
      r0 = 0;
      r3 = 0;
      if (r1) {
        r5 = r4[8];
        r1 = r5 > r0;
        r3 = 0;
        if (r1) {
          r5 = globalThis;
          r6 = H.globalValue("Date");
          r5 = r6.now;
          r5 = Reflect.apply(r5, r6, []);
          r4 = r4[8];
          r3 = r5 - r4;
        }
      }
      r2.liveMs = r3;
      return r2;
    }, env);
  }

  // F9441 · actionTraceTail
  function make9441(env) {
    return H.capture(function actionTraceTail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r0 = 0;
      if (!(r2 > r0)) {
        r1 = [];
      } else {
        r3 = env;
        r4 = r3[14];
        r3 = r4.slice;
        r2 = -r2;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F9442 · subscribeActionTrace
  function make9442(env) {
    return H.capture(function subscribeActionTrace(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[16];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21991(scope);
    }, env);
  }

  // F9443 · actionLineText
  function make9443(env) {
    return H.capture(function actionLineText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r3 = arg1;
      r4 = r3.at;
      r0 = 1000;
      r1 = r4 / r0;
      r4 = r1.toFixed;
      r0 = 3;
      r13 = Reflect.apply(r4, r1, [r0]);
      r12 = r3.tag;
      r11 = r3.a;
      r10 = r3.b;
      r4 = r3.ms;
      r9 = "";
      r2 = void 0;
      r8 = r9;
      if (!(r4 === r2)) {
        r5 = r3.ms;
        r4 = r5.toFixed;
        r0 = 1;
        r7 = Reflect.apply(r4, r5, [r0]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "ms";
        r4 = " duration=";
        r8 = Reflect.apply(r6, r4, [r7, r5]);
      }
      r4 = r3.detail;
      if (r4) {
        r6 = r3.detail;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "]";
        r3 = " [";
        r9 = Reflect.apply(r5, r3, [r6, r4]);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r17 = "/";
      r19 = " ";
      r21 = "s ";
      r23 = "+";
      r22 = r13;
      r20 = r12;
      r18 = r11;
      r16 = r10;
      r15 = r8;
      r14 = r9;
      r3 = Reflect.apply(r7, r23, [r22, r21, r20, r19, r18, r17, r16, r15, r14]);
      return r3;
    }, env);
  }

  // F9444 · actionTraceText
  function make9444(env) {
    return H.capture(function actionTraceText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = r6[7];
            if (!r3) { block = 20; continue; }
            r5 = r6[35];
            r3 = void 0;
            r3 = Reflect.apply(r5, r3, []);
          case 20:
            r3 = r6[7];
            if (r3) { block = 33; continue; }
            r11 = r6[9];
            block = 50; continue;
          case 33:
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r11 = Reflect.apply(r5, r7, []);
          case 50:
            r7 = H.scope(env);
            r7[0] = r11;
            r5 = r6[8];
            r1 = 0;
            r3 = r5 > r1;
            r8 = 0;
            if (!r3) { block = 99; continue; }
            r5 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r5 = r6[8];
            r5 = r11 - r5;
            r8 = Reflect.apply(r9, r10, [r1, r5]);
          case 99:
            r7[1] = r8;
            r9 = r6[20];
            r5 = r9.values;
            r31 = Reflect.apply(r5, r9, []);
            r10 = [];
            r32 = r10;
            r30 = 0;
            r0 = H.append(r32, r31, r30);
            r9 = r10.map;
            r5 = make21992(r7);
            r5 = Reflect.apply(r9, r10, [r5]);
            r31 = r6[14];
            r10 = [];
            r32 = r10;
            r30 = H.append(r32, r31, r30);
            r32 = r10;
            r31 = r5;
            r0 = H.append(r32, r31, r30);
            r9 = r10.sort;
            r3 = void 0;
            r5 = make21993(r3);
            r13 = Reflect.apply(r9, r10, [r5]);
            r5 = globalThis;
            r9 = H.globalValue("globalThis");
            r10 = r9.__dshNetLog;
            r9 = r6[8];
            if (!(r9 > r1)) { block = 227; continue; }
            r11 = H.globalValue("Array");
            r9 = r11.isArray;
            r9 = Reflect.apply(r9, r11, [r10]);
            if (r9) { block = 233; continue; }
          case 227:
            r11 = [];
            block = 264; continue;
          case 233:
            r9 = r10.filter;
            r7 = make21994(r7);
            r9 = Reflect.apply(r9, r10, [r7]);
            r7 = r9.slice;
            r0 = -200;
            r11 = Reflect.apply(r7, r9, [r0]);
          case 264:
            r7 = r6[8];
            r4 = r7 > r1;
            r7 = "-";
            r17 = r7;
            if (!r4) { block = 543; continue; }
            r32 = r6[8];
            r9 = H.globalValue("Date");
            r10 = void 0;
            r33 = r10;
            r9 = Reflect.construct(r9, [r32]);
            r10 = H.isObject(r9) ? r9 : r10;
            r9 = r10.getFullYear;
            r21 = Reflect.apply(r9, r10, []);
            r9 = r10.getMonth;
            r9 = Reflect.apply(r9, r10, []);
            r0 = 1;
            r12 = r9 + r0;
            r9 = H.globalValue("String");
            r14 = Reflect.apply(r9, r3, [r12]);
            r9 = r14.padStart;
            r12 = "0";
            r0 = 2;
            r30 = Reflect.apply(r9, r14, [r0, r12]);
            r9 = r10.getDate;
            r14 = Reflect.apply(r9, r10, []);
            r9 = H.globalValue("String");
            r14 = Reflect.apply(r9, r3, [r14]);
            r9 = r14.padStart;
            r28 = Reflect.apply(r9, r14, [r0, r12]);
            r9 = r10.getHours;
            r14 = Reflect.apply(r9, r10, []);
            r9 = H.globalValue("String");
            r14 = Reflect.apply(r9, r3, [r14]);
            r9 = r14.padStart;
            r26 = Reflect.apply(r9, r14, [r0, r12]);
            r9 = r10.getMinutes;
            r14 = Reflect.apply(r9, r10, []);
            r9 = H.globalValue("String");
            r14 = Reflect.apply(r9, r3, [r14]);
            r9 = r14.padStart;
            r24 = Reflect.apply(r9, r14, [r0, r12]);
            r9 = r10.getSeconds;
            r10 = Reflect.apply(r9, r10, []);
            r9 = H.globalValue("String");
            r10 = Reflect.apply(r9, r3, [r10]);
            r9 = r10.padStart;
            r22 = Reflect.apply(r9, r10, [r0, r12]);
            r9 = H.globalValue("HermesInternal");
            r14 = r9.concat;
            r12 = ":";
            r27 = " ";
            r33 = "";
            r32 = r21;
            r31 = r7;
            r29 = r7;
            r25 = r12;
            r23 = r12;
            r17 = Reflect.apply(r14, r33, [r32, r31, r30, r29, r28, r27, r26, r25, r24, r23, r22]);
          case 543:
            r0 = 1000;
            r2 = r8 / r0;
            r8 = r2.toFixed;
            r0 = 1;
            r30 = Reflect.apply(r8, r2, [r0]);
            r28 = r13.length;
            r26 = r6[13];
            r8 = H.globalValue("HermesInternal");
            r14 = r8.concat;
            r27 = " dropped: ";
            r29 = "s  events: ";
            r31 = "  dur: ";
            r33 = "when: ";
            r32 = r17;
            r9 = Reflect.apply(r14, r33, [r32, r31, r30, r29, r28, r27, r26]);
            r8 = ["dsh-action-trace v2"];
            r8[1] = r9;
            r9 = r6[15];
            r15 = r9.device;
            if (r15) { block = 648; continue; }
            r15 = r7;
          case 648:
            r9 = r6[15];
            r14 = r9.screen;
            if (r14) { block = 664; continue; }
            r14 = r7;
          case 664:
            r9 = H.globalValue("HermesInternal");
            r12 = r9.concat;
            r10 = "  screen: ";
            r9 = "device: ";
            r9 = Reflect.apply(r12, r9, [r15, r10, r14]);
            r8[2] = r9;
            r9 = r6[15];
            r14 = r9.app;
            if (r14) { block = 714; continue; }
            r14 = r7;
          case 714:
            r9 = r6[15];
            r12 = r9.runtime;
            if (r12) { block = 730; continue; }
            r12 = r7;
          case 730:
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r9 = "  runtime: ";
            r7 = "app: ";
            r7 = Reflect.apply(r10, r7, [r14, r9, r12]);
            r8[3] = r7;
            r10 = r6[3];
            r9 = r10.map;
            r7 = make21995(r6);
            r10 = Reflect.apply(r9, r10, [r7]);
            r9 = r10.join;
            r7 = "、";
            r12 = Reflect.apply(r9, r10, [r7]);
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r9 = "；公共线程与网络信息用于关联。";
            r7 = "targets: ";
            r7 = Reflect.apply(r10, r7, [r12, r9]);
            r8[4] = r7;
            r7 = "clock: JS 单调时钟；UI 在发生处取时刻；jsQueue 是回传等待，不是动画耗时。";
            r8[5] = r7;
            r7 = "measure: js:late=心跳检测窗口/迟到量；ui:gap=界面帧间隔；render=本区域函数到提交的墙钟耗时，含调度等待，不等于 CPU。";
            r8[6] = r7;
            r7 = "batch: a=次数 b=处理条数或字数；work/max=同步处理总耗时/最大耗时。时间重叠只用于关联，不自动判定原因。";
            r8[7] = r7;
            r7 = "interaction: 同号关联发送处理与显式 UI 探针；不把后来的无关页面提交或布局算成动作完成，ui-frame 不是呈现确认。";
            r8[8] = r7;
            r7 = "media: a=选图批次 b=张数或图片序号（image=逐张）；picker-result-js 是 JS 收到结果，native:media:picker-result 是 Android 原生收到结果，均不是手指按确认的精确时刻。";
            r8[9] = r7;
            r7 = "composer: render-commit/layout-revision-js 按自身渲染编号对应；thumb-*-js 是加载回调送到 JS；native:ui-gap 是主线程帧回调间隔，不能单独证明 CPU 原因。";
            r8[10] = r7;
            r7 = "session: page-commit 的 a 是页实例编号；同实例换身份不是重挂载；render-body 只量页面函数同步执行；render-commit/passive-entry 量本 hook 进入布局/普通副作用，含子树与调度等待，不代表整页初始化完成。";
            r8[11] = r7;
            r7 = "native:main-stack: a=请求取栈时距上次主线程帧毫秒 b=本段采样序号；captureMs 是取栈等待，state/stack 是该区间的 Java 线程线索，不是 CPU 分析，也不覆盖 native/JNI 内部。";
            r8[12] = r7;
            r7 = r8.join;
            r9 = "\n";
            r8 = Reflect.apply(r7, r8, [r9]);
            r7 = [];
            r7[0] = r8;
            r15 = r13.length;
            r10 = r13.map;
            r8 = r6[36];
            r10 = Reflect.apply(r10, r13, [r8]);
            r8 = r10.join;
            r14 = Reflect.apply(r8, r10, [r9]);
            if (r14) { block = 968; continue; }
            r14 = "（空）";
          case 968:
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r10 = " 条）---\n";
            r8 = "--- 时间轴（";
            r8 = Reflect.apply(r12, r8, [r15, r10, r14]);
            r7[1] = r8;
            r8 = H.scope(env);
            r8[0] = r13;
            r12 = r13.filter;
            r10 = make21997(r3);
            r13 = Reflect.apply(r12, r13, [r10]);
            r12 = r13.sort;
            r10 = make21998(r3);
            r12 = Reflect.apply(r12, r13, [r10]);
            r10 = r12.slice;
            r0 = 12;
            r12 = Reflect.apply(r10, r12, [r1, r0]);
            r10 = r12.map;
            r8 = make21999(r8);
            r10 = Reflect.apply(r10, r12, [r8]);
            r8 = r10.join;
            r12 = Reflect.apply(r8, r10, [r9]);
            if (r12) { block = 1087; continue; }
            r12 = "没有达到记录阈值的停顿；请结合侧栏动作与区域批量计数。";
          case 1087:
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "--- 关注窗口 ---\n";
            r8 = Reflect.apply(r10, r8, [r12]);
            r7[2] = r8;
            r10 = r11.length;
            r8 = r11.map;
            r6 = make21996(r6);
            r8 = Reflect.apply(r8, r11, [r6]);
            r6 = r8.join;
            r9 = Reflect.apply(r6, r8, [r9]);
            if (r9) { block = 1150; continue; }
            r9 = "（空）";
          case 1150:
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r6 = " 条，复用网络台账，最多末 200 条）---\n";
            r5 = "--- 请求（";
            r5 = Reflect.apply(r8, r5, [r10, r6, r9]);
            r7[3] = r5;
            r6 = r7.join;
            r5 = "\n\n";
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
        }
      }
    }, env);
  }

  // F9445 · get
  function make9445(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ACTION_TRACE_TARGETS;
    }, env);
  }

  // F9446 · get
  function make9446(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ACTION_TRACE_TARGET_LABELS;
    }, env);
  }

  // F21984
  function make21984(env) {
    return H.capture(function fn21984(arg1) {
      return arg1 !== "center";
    }, env);
  }

  // F21985
  function make21985(env) {
    return H.capture(function fn21985() {
      env[22] = null;
      const value = env[26];
      value();
      return void 0;
    }, env);
  }

  // F21986
  function make21986(env) {
    return H.capture(function fn21986() {
      const value = env[0];
      const get_stop = value.stop;
      Reflect.apply(get_stop, value, []);
      const get_p = env.p;
      const value2 = get_p[18];
      const get_delete = value2.delete;
      Reflect.apply(get_delete, value2, [value]);
      return void 0;
    }, env);
  }

  // F21987
  function make21987(env) {
    return H.capture(function fn21987() {
      const get_p = env.p;
      const value = get_p[17];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21988
  function make21988(env) {
    return H.capture(function fn21988(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F21989
  function make21989(env) {
    return H.capture(function fn21989() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31420(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21990
  function make21990(env) {
    return H.capture(function fn21990() {
      const value = env[30];
      value();
      env[23] = null;
      return void 0;
    }, env);
  }

  // F21991
  function make21991(env) {
    return H.capture(function fn21991() {
      const get_p = env.p;
      const value = get_p[16];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21992
  function make21992(env) {
    return H.capture(function fn21992(arg1) {
      const value = {at: null, tag: "net:pending", a: null, b: 0, ms: null, detail: null};
      const get_at = arg1.at;
      value.at = get_at;
      const get_id = arg1.id;
      value.a = get_id;
      const value2 = env[1];
      const get_at2 = arg1.at;
      const value3 = value2 - get_at2;
      value.ms = value3;
      const get_detail = arg1.detail;
      value.detail = get_detail;
      return value;
    }, env);
  }

  // F21993
  function make21993(env) {
    return H.capture(function fn21993(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F21994
  function make21994(env) {
    return H.capture(function fn21994(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.at;
      r3 = env;
      r3 = r3[0];
      r0 = r4 <= r3;
      if (r0) {
        r3 = r2.at;
        r2 = r2.ms;
        r3 = r3 + r2;
        r2 = env.p;
        r2 = r2[8];
        r0 = r3 >= r2;
      }
      return r0;
    }, env);
  }

  // F21995
  function make21995(env) {
    return H.capture(function fn21995(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ACTION_TRACE_TARGET_LABELS = value4.ACTION_TRACE_TARGET_LABELS;
      return get_ACTION_TRACE_TARGET_LABELS[arg1];
    }, env);
  }

  // F21996
  function make21996(env) {
    return H.capture(function fn21996(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r3 = arg1;
      r5 = r3.at;
      r4 = env;
      r4 = r4[8];
      r4 = r5 - r4;
      r0 = 1000;
      r1 = r4 / r0;
      r4 = r1.toFixed;
      r0 = 3;
      r13 = Reflect.apply(r4, r1, [r0]);
      r12 = r3.method;
      r11 = r3.path;
      r10 = r3.status;
      r2 = null;
      if (!(!(r10 == r2))) {
        r10 = r3.error;
      }
      if (!(!(r10 == r2))) {
        r10 = "-";
      }
      r9 = r3.ms;
      r4 = r3.channel;
      r8 = "";
      if (r4) {
        r5 = r3.channel;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = " #";
        r8 = Reflect.apply(r4, r3, [r5]);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r15 = "ms";
      r5 = " ";
      r23 = "s ";
      r25 = "+";
      r24 = r13;
      r22 = r12;
      r21 = r5;
      r20 = r11;
      r19 = r5;
      r18 = r10;
      r17 = r5;
      r16 = r9;
      r14 = r8;
      r3 = Reflect.apply(r7, r25, [r24, r23, r22, r21, r20, r19, r18, r17, r16, r15, r14]);
      return r3;
    }, env);
  }

  // F21997
  function make21997(env) {
    return H.capture(function fn21997(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.tag;
      r3 = "js:late";
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = r2.tag;
        r3 = "ui:gap";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = r2.tag;
        r2 = "native:ui-gap";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F21998
  function make21998(env) {
    return H.capture(function fn21998(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg2;
      r3 = r2.ms;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg1;
      r2 = r2.ms;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F21999
  function make21999(env) {
    return H.capture(function fn21999(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(null);
              r4 = arg1;
              r0[0] = r4;
              r1 = r4.at;
              r3 = 500;
              r1 = r1 - r3;
              r0[1] = r1;
              r5 = r4.at;
              r2 = r4.ms;
              r8 = null;
              if (!(r2 == r8)) { block = 51; continue; }
              r2 = 0;
            case 51:
              handler = -1;
              r1 = env;
              r2 = r5 + r2;
              r2 = r2 + r3;
              r0[2] = r2;
              r2 = r1[0];
              r1 = r2.filter;
              r0 = make31421(r0);
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r16 = r3;
              r2 = Reflect.construct(r2, []);
              r5 = H.isObject(r2) ? r2 : r3;
              r7 = r1;
              r6 = H.begin(r7);
              r3 = 1;
              r1 = void 0;
            case 119:
              handler = -1;
              r9 = r7;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r1) { block = 183; continue; }
              handler = 176;
              r11 = r5.set;
              r10 = r9.tag;
              r12 = r5.get;
              r9 = r9.tag;
              r9 = Reflect.apply(r12, r5, [r9]);
              if (!(r9 == r8)) { block = 164; continue; }
              r9 = 0;
            case 164:
              handler = 176;
              r9 = r9 + r3;
              r9 = Reflect.apply(r11, r5, [r10, r9]);
              block = 119; continue;
            case 176:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 183:
              handler = -1;
              r3 = env.p;
              r3 = r3[36];
              r4 = Reflect.apply(r3, r1, [r4]);
              r3 = [];
              r15 = r3;
              r14 = r5;
              r13 = 0;
              r2 = H.append(r15, r14, r13);
              r2 = r3.map;
              r1 = make31422(r1);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.join;
              r1 = "、";
              r3 = Reflect.apply(r2, r3, [r1]);
              if (r3) { block = 249; continue; }
              r3 = "无已记录事件";
            case 249:
              handler = -1;
              r0 = H.globalValue("HermesInternal");
              r2 = r0.concat;
              r1 = " 附近±500ms：";
              r0 = "";
              r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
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

  // F31420 · ?anon_0_
  function make31420(env) {
    return H.capture(function fn31420() {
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
              if (r0 === r4) { block = 433; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 396; continue; }
              handler = 385;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r12 = 0;
              if (r12 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r7 = r1[2];
              r8 = r7[35];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 107:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 126:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 135:
              handler = 385;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r10 = r1[2];
              r7 = r10[7];
              if (r7) { block = 176; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 176:
              handler = 385;
              r7 = r1[1];
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r14 = r10[18];
              r11 = [];
              r15 = r11;
              r13 = 0;
              r10 = H.append(r15, r14, r13);
              r10 = r11.map;
              r7 = make36363(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 286:
              handler = 385;
              r5 = 1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 357; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 330; continue; }
              r7 = false;
            case 330:
              handler = 385;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 357:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 376:
              handler = 385;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 385:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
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

  // F31421
  function make31421(env) {
    return H.capture(function fn31421(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r3 = arg1;
      r5 = r4[0];
      r1 = r3 !== r5;
      if (r1) {
        r6 = r3.at;
        r5 = r4[2];
        r1 = r6 <= r5;
      }
      if (r1) {
        r5 = r3.at;
        r3 = r3.ms;
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = 0;
        }
        r3 = r5 + r3;
        r2 = r4[1];
        r1 = r3 >= r2;
      }
      return r1;
    }, env);
  }

  // F31422
  function make31422(env) {
    return H.capture(function fn31422(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r5;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "×";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F36363
  function make36363(env) {
    return H.capture(function fn36363(arg1) {
      const get_flush = arg1.flush;
      const value = env[0];
      return Reflect.apply(get_flush, arg1, [value]);
    }, env);
  }

  return make1230(void 0);
};
