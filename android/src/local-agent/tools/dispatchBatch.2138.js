// Metro 2138 · dispatchBatch
module.exports = function(H) {
  // F2139
  function make2139(env) {
    return H.capture(function module2138(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15049(scope);
      scope[6] = make15050(void 0);
      scope[7] = make15052(scope);
      scope[8] = make15053(scope);
      scope[9] = make15057(scope);
      scope[10] = make15059(scope);
      scope[11] = make15060(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dispatchBatch = make15051(scope);
      exports.onBatchSettled = make15058(scope);
      exports.restoreBatch = make15054(scope);
      exports.statusBatch = make15055(scope);
      exports.stopBatch = make15056(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      scope[4] = 0;
      return void 0;
    }, env);
  }

  // F15049 · nextBatchId
  function make15049(env) {
    return H.capture(function nextBatchId() {
      const value = env[4];
      const value2 = value + 1;
      env[4] = value2;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value3.toString;
      const value4 = Reflect.apply(get_toString, value3, [36]);
      const value5 = env[4];
      const get_toString2 = value5.toString;
      const value6 = Reflect.apply(get_toString2, value5, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "batch-", [value4, "-", value6]);
    }, env);
  }

  // F15050 · stateWord
  function make15050(env) {
    return H.capture(function stateWord(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = arg2;
      r1 = "done";
      if (!(r1 === r3)) {
        r1 = "failed";
        if (!(r1 === r3)) {
          r1 = "timeout";
          if (!(r1 === r3)) {
            r1 = "stopped";
            if (!(r1 === r3)) {
              r1 = "offline";
              if (!(r1 === r3)) {
                r1 = "localAgentChat.task.state.running";
                r0 = void 0;
                r1 = Reflect.apply(r2, r0, [r1]);
                return r1;
              }
              r1 = "localAgentChat.batch.state.offline";
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r1;
            }
            r1 = "localAgentChat.task.state.stopped";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          }
          r1 = "localAgentChat.batch.state.timeout";
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
        r1 = "localAgentChat.batch.state.failed";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "localAgentChat.task.state.done";
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F15051 · dispatchBatch
  function make15051(env) {
    return H.capture(function dispatchBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F15052 · _dispatchBatch
  function make15052(env) {
    return H.capture(function _dispatchBatch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25655(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F15053 · watchMembers
  function make15053(env) {
    return H.capture(function watchMembers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r1[0] = r0;
              r3 = make25656(r1);
              r0 = r0.tasks;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 29:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 63; continue; }
              handler = 56;
              r4 = r4.taskId;
              r4 = Reflect.apply(r3, r0, [r4]);
              block = 29; continue;
            case 56:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 63:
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

  // F15054 · restoreBatch
  function make15054(env) {
    return H.capture(function restoreBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r5 = arguments[3];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[2];
        r4 = Reflect.apply(r6, r1, [r4]);
        r5 = r4.sourceLocalAgentText;
      }
      r7 = arg1;
      r6 = r3[3];
      r4 = r6.has;
      r4 = Reflect.apply(r4, r6, [r7]);
      if (!(r4)) {
        r10 = arg2;
        r4 = r10.length;
        r0 = 0;
        if (!(r4 === r0)) {
          r8 = arg3;
          r9 = r10.map;
          r4 = make25657(r1);
          r9 = Reflect.apply(r9, r10, [r4]);
          r4 = {batchId: null, tasks: null, offline: null, snapshots: null, pending: null, snapshot: null, watchers: null, unsubs: null, settled: false, text: null};
          r4.batchId = r7;
          r4.tasks = r9;
          r4.offline = r8;
          r8 = globalThis;
          r10 = H.globalValue("Map");
          r11 = void 0;
          r14 = r11;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r11;
          r4.snapshots = r10;
          r9 = r9.length;
          r4.pending = r9;
          r9 = {state: "running"};
          r4.snapshot = r9;
          r8 = H.globalValue("Set");
          r9 = void 0;
          r14 = r9;
          r8 = Reflect.construct(r8, []);
          r8 = H.isObject(r8) ? r8 : r9;
          r4.watchers = r8;
          r8 = [];
          r4.unsubs = r8;
          r4.text = r5;
          r5 = r6.set;
          r5 = Reflect.apply(r5, r6, [r7, r4]);
          r3 = r3[8];
          r2 = Reflect.apply(r3, r1, [r4]);
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F15055 · statusBatch
  function make15055(env) {
    return H.capture(function statusBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r4 = r1[0];
        r2 = r1[1];
        r2 = r2[2];
        r2 = Reflect.apply(r4, r0, [r2]);
        r3 = r2.sourceLocalAgentText;
      }
      r4 = arg1;
      r2 = r1[3];
      r1 = r2.get;
      r4 = Reflect.apply(r1, r2, [r4]);
      if (!(r4)) {
        r1 = {state: "failed", summary: null};
        r2 = "localAgentChat.batch.unknown";
        r2 = Reflect.apply(r3, r0, [r2]);
        r1.summary = r2;
        return r1;
      }
      r1 = {state: null};
      r2 = r4.snapshot;
      r2 = r2.state;
      r1.state = r2;
      r2 = r4.snapshot;
      r2 = r2.summary;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {summary: null};
        r4 = r4.snapshot;
        r4 = r4.summary;
        r3.summary = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F15056 · stopBatch
  function make15056(env) {
    return H.capture(function stopBatch(arg1) {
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

  // F15057 · _stopBatch
  function make15057(env) {
    return H.capture(function _stopBatch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25658(r4);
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

  // F15058 · onBatchSettled
  function make15058(env) {
    return H.capture(function onBatchSettled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(null);
      r5 = arg2;
      r1[0] = r5;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r6 = r2[0];
        r4 = r2[1];
        r4 = r4[2];
        r4 = Reflect.apply(r6, r0, [r4]);
        r3 = r4.sourceLocalAgentText;
      }
      r4 = arg1;
      r1[1] = r3;
      r1[2] = r0;
      r1[3] = r0;
      r3 = r2[3];
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1[2] = r2;
      if (!(r2)) {
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r6 = Reflect.apply(r3, r4, []);
        r4 = r6.then;
        r3 = make25659(r1);
        r3 = Reflect.apply(r4, r6, [r3]);
        r3 = make25660(r0);
        return r3;
      }
      r3 = r2.settled;
      if (!(r3)) {
        r4 = r2.watchers;
        r3 = r4.add;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = make25663(r1);
        return r3;
      }
      r2 = r2.snapshot;
      r1[3] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.then;
      r1 = make25661(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = make25662(r0);
      return r1;
    }, env);
  }

  // F15059 · settleBatch
  function make15059(env) {
    return H.capture(function settleBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = r3.settled;
              if (r1) { block = 193; continue; }
              r1 = true;
              r3.settled = r1;
              r6 = r3.unsubs;
              r1 = [];
              r3.unsubs = r1;
              r1 = r6;
              r2 = H.begin(r1);
            case 51:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 88; continue; }
              handler = 81;
              r5 = r6;
              handler = 77;
              r6 = r5;
              r6 = Reflect.apply(r6, r0, []);
              block = 79; continue;
            case 77:
              handler = 81;
              r6 = caught;
            case 79:
              handler = 81;
              block = 51; continue;
            case 81:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 88:
              handler = -1;
              r1 = env;
              r1 = r1[11];
              r1 = Reflect.apply(r1, r0, [r3]);
              r3.snapshot = r1;
              r5 = r3.watchers;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r9 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r3.watchers = r1;
              r1 = r5;
              r2 = H.begin(r1);
            case 147:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 191; continue; }
              handler = 184;
              r4 = r5;
              handler = 180;
              r6 = r4;
              r5 = r3.snapshot;
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 182; continue;
            case 180:
              handler = 184;
              r5 = caught;
            case 182:
              handler = 184;
              block = 147; continue;
            case 184:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 191:
              handler = -1;
              return r0;
            case 193:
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

  // F15060 · mergeBatch
  function make15060(env) {
    return H.capture(function mergeBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r33 = env;
              r3 = arg1;
              r13 = void 0;
              r10 = void 0;
              r0 = void 0;
              r6 = void 0;
              r7 = void 0;
              r32 = void 0;
              r31 = void 0;
              r12 = r3.text;
              r1 = r3.tasks;
              r2 = r1.length;
              r1 = r3.offline;
              r1 = r1.length;
              r9 = r2 + r1;
              r5 = 0;
              r10 = 0;
              r0 = 0;
              r6 = 0;
              r7 = 0;
              r19 = [];
              r15 = [];
              r1 = "localAgentChat.common.segmentSep";
              r14 = Reflect.apply(r12, r13, [r1]);
              r1 = r3.tasks;
              r30 = r1;
              r16 = H.begin(r30);
              r18 = "localAgentChat.batch.line";
              r4 = "done";
              r29 = 1;
              r28 = null;
              r27 = "localAgentChat.batch.line.timeout";
              r26 = "localAgentChat.common.errorNote";
              r8 = "";
              r25 = "localAgentChat.batch.line.stopped";
              r1 = globalThis;
              r24 = ": ";
              r23 = " ";
              r22 = "localAgentChat.batch.line.failed";
              r21 = "localAgentChat.batch.state.offline";
              r20 = "localAgentChat.batch.state.failed";
              r17 = "offline";
              r2 = "stopped";
              r11 = "timeout";
            case 155:
              handler = -1;
              r34 = r30;
              step = H.next(r16); if (step) { r34 = step.value; } else { r16 = r34 = void 0; };
              r35 = r16;
              if (r35 === r13) { block = 727; continue; }
              handler = 720;
              r32 = r34.deviceId;
              r36 = r34.taskId;
              r35 = r3.snapshots;
              r34 = r35.get;
              r34 = Reflect.apply(r34, r35, [r36]);
              if (!(r34 == r28)) { block = 213; continue; }
              r34 = {state: "failed", errorCode: "unknown-task"};
            case 213:
              handler = 720;
              r31 = r34;
              r34 = r34.state;
              if (r34 === r4) { block = 636; continue; }
              r34 = r31;
              r34 = r34.state;
              if (r34 === r11) { block = 538; continue; }
              r34 = r31;
              r34 = r34.state;
              if (r34 === r2) { block = 412; continue; }
              r34 = r0;
              r0 = r34 + r29;
              r34 = r31;
              r34 = r34.state;
              if (r34 === r17) { block = 325; continue; }
              r34 = r31;
              r35 = r34.summary;
              r34 = r35 == r28;
              r37 = void 0;
              if (r34) { block = 303; continue; }
              r34 = r35.trim;
              r37 = Reflect.apply(r34, r35, []);
            case 303:
              handler = 720;
              if (r37) { block = 315; continue; }
              r34 = r31;
              r37 = r34.errorCode;
            case 315:
              handler = 720;
              if (r37) { block = 323; continue; }
              r37 = Reflect.apply(r12, r13, [r20]);
            case 323:
              handler = 720;
              block = 330; continue;
            case 325:
              handler = 720;
              r37 = Reflect.apply(r12, r13, [r21]);
            case 330:
              handler = 720;
              r35 = r19.push;
              r36 = r32;
              r34 = H.globalValue("HermesInternal");
              r34 = r34.concat;
              r34 = Reflect.apply(r34, r8, [r36, r23, r37]);
              r34 = Reflect.apply(r35, r19, [r34]);
              r35 = r15.push;
              r34 = {deviceId: null, result: null};
              r34.deviceId = r36;
              r36 = {reason: null};
              r36.reason = r37;
              r36 = Reflect.apply(r12, r13, [r22, r36]);
              r34.result = r36;
              r34 = Reflect.apply(r12, r13, [r18, r34]);
              r34 = Reflect.apply(r35, r15, [r34]);
              block = 715; continue;
            case 412:
              handler = 720;
              r34 = r7;
              r7 = r34 + r29;
              r34 = r31;
              r36 = r34.summary;
              r35 = r36 == r28;
              r34 = void 0;
              if (r35) { block = 445; continue; }
              r35 = r36.trim;
              r34 = Reflect.apply(r35, r36, []);
            case 445:
              handler = 720;
              r37 = r8;
              if (!r34) { block = 484; continue; }
              r34 = r31;
              r35 = r34.summary;
              r34 = r35.trim;
              r35 = Reflect.apply(r34, r35, []);
              r34 = H.globalValue("HermesInternal");
              r34 = r34.concat;
              r37 = Reflect.apply(r34, r24, [r35]);
            case 484:
              handler = 720;
              r35 = r15.push;
              r34 = {deviceId: null, result: null};
              r36 = r32;
              r34.deviceId = r36;
              r36 = {note: null};
              r36.note = r37;
              r36 = Reflect.apply(r12, r13, [r25, r36]);
              r34.result = r36;
              r34 = Reflect.apply(r12, r13, [r18, r34]);
              r34 = Reflect.apply(r35, r15, [r34]);
              block = 715; continue;
            case 538:
              handler = 720;
              r34 = r6;
              r6 = r34 + r29;
              r34 = r31;
              r34 = r34.errorCode;
              r37 = r8;
              if (!r34) { block = 585; continue; }
              r34 = {code: null};
              r35 = r31;
              r35 = r35.errorCode;
              r34.code = r35;
              r37 = Reflect.apply(r12, r13, [r26, r34]);
            case 585:
              handler = 720;
              r35 = r15.push;
              r34 = {deviceId: null, result: null};
              r36 = r32;
              r34.deviceId = r36;
              r36 = {errorNote: null};
              r36.errorNote = r37;
              r36 = Reflect.apply(r12, r13, [r27, r36]);
              r34.result = r36;
              r34 = Reflect.apply(r12, r13, [r18, r34]);
              r34 = Reflect.apply(r35, r15, [r34]);
              block = 715; continue;
            case 636:
              handler = 720;
              r34 = r10;
              r10 = r34 + r29;
              r35 = r15.push;
              r34 = {deviceId: null, result: null};
              r36 = r32;
              r34.deviceId = r36;
              r36 = r31;
              r38 = r36.summary;
              r37 = r38 == r28;
              r36 = void 0;
              if (r37) { block = 687; continue; }
              r37 = r38.trim;
              r36 = Reflect.apply(r37, r38, []);
            case 687:
              handler = 720;
              if (r36) { block = 700; continue; }
              r37 = r33[6];
              r36 = Reflect.apply(r37, r13, [r4, r12]);
            case 700:
              handler = 720;
              r34.result = r36;
              r34 = Reflect.apply(r12, r13, [r18, r34]);
              r34 = Reflect.apply(r35, r15, [r34]);
            case 715:
              handler = 720;
              block = 155; continue;
            case 720:
              handler = -1;
              r11 = caught;
              H.close(r16, true);
              throw r11;
            case 727:
              handler = -1;
              r11 = r3.offline;
              r17 = r11;
              r16 = H.begin(r17);
              r11 = "localAgentChat.batch.line.offline";
            case 743:
              handler = -1;
              r20 = r17;
              step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
              r20 = r16;
              if (r20 === r13) { block = 801; continue; }
              handler = 794;
              r21 = r15.push;
              r20 = {deviceId: null, result: null};
              r20.deviceId = r22;
              r22 = Reflect.apply(r12, r13, [r11]);
              r20.result = r22;
              r20 = Reflect.apply(r12, r13, [r18, r20]);
              r20 = Reflect.apply(r21, r15, [r20]);
              block = 743; continue;
            case 794:
              handler = -1;
              r11 = caught;
              H.close(r16, true);
              throw r11;
            case 801:
              handler = -1;
              r11 = {count: null};
              r11.count = r10;
              r10 = "localAgentChat.batch.segment.done";
              r10 = Reflect.apply(r12, r13, [r10, r11]);
              r11 = [];
              r11[0] = r10;
              r10 = r0;
              if (!(r10 > r5)) { block = 927; continue; }
              r16 = r11.push;
              r17 = {count: null, note: null};
              r10 = r0;
              r17.count = r10;
              r10 = r19.length;
              r18 = r10 > r5;
              r10 = r8;
              if (!r18) { block = 908; continue; }
              r18 = r19.join;
              r21 = Reflect.apply(r18, r19, [r14]);
              r18 = H.globalValue("HermesInternal");
              r20 = r18.concat;
              r19 = "）";
              r18 = "（";
              r10 = Reflect.apply(r20, r18, [r21, r19]);
            case 908:
              handler = -1;
              r17.note = r10;
              r10 = "localAgentChat.batch.segment.failed";
              r10 = Reflect.apply(r12, r13, [r10, r17]);
              r10 = Reflect.apply(r16, r11, [r10]);
            case 927:
              handler = -1;
              r10 = r6;
              if (!(r10 > r5)) { block = 967; continue; }
              r16 = r11.push;
              r17 = {count: null};
              r10 = r6;
              r17.count = r10;
              r10 = "localAgentChat.batch.segment.timeout";
              r10 = Reflect.apply(r12, r13, [r10, r17]);
              r10 = Reflect.apply(r16, r11, [r10]);
            case 967:
              handler = -1;
              r10 = r7;
              if (!(r10 > r5)) { block = 1007; continue; }
              r16 = r11.push;
              r17 = {count: null};
              r10 = r7;
              r17.count = r10;
              r10 = "localAgentChat.batch.segment.stopped";
              r10 = Reflect.apply(r12, r13, [r10, r17]);
              r10 = Reflect.apply(r16, r11, [r10]);
            case 1007:
              handler = -1;
              r10 = r3.offline;
              r10 = r10.length;
              if (!(r10 > r5)) { block = 1063; continue; }
              r16 = r11.push;
              r17 = {count: null};
              r10 = r3.offline;
              r10 = r10.length;
              r17.count = r10;
              r10 = "localAgentChat.batch.segment.offline";
              r10 = Reflect.apply(r12, r13, [r10, r17]);
              r10 = Reflect.apply(r16, r11, [r10]);
            case 1063:
              handler = -1;
              r10 = {total: null, segments: null};
              r10.total = r9;
              r9 = r11.join;
              r9 = Reflect.apply(r9, r11, [r14]);
              r10.segments = r9;
              r9 = "localAgentChat.batch.head";
              r10 = Reflect.apply(r12, r13, [r9, r10]);
              r9 = r15.length;
              r9 = r9 > r5;
              if (!r9) { block = 1143; continue; }
              r11 = {lines: null};
              r14 = r15.join;
              r9 = "\n";
              r9 = Reflect.apply(r14, r15, [r9]);
              r11.lines = r9;
              r9 = "localAgentChat.batch.detail";
              r8 = Reflect.apply(r12, r13, [r9, r11]);
            case 1143:
              handler = -1;
              r9 = [];
              r9[0] = r10;
              r9[1] = r8;
              r8 = r9.filter;
              r1 = H.globalValue("Boolean");
              r9 = Reflect.apply(r8, r9, [r1]);
              r8 = r9.join;
              r1 = "\n";
              r9 = Reflect.apply(r8, r9, [r1]);
              r8 = r9.slice;
              r1 = 4000;
              r1 = Reflect.apply(r8, r9, [r5, r1]);
              if (r7 > r5) { block = 1269; continue; }
              r7 = r0;
              r0 = "failed";
              r2 = r0;
              if (r7 > r5) { block = 1269; continue; }
              r2 = r0;
              if (r6 > r5) { block = 1269; continue; }
              r6 = r3.tasks;
              r6 = r6.length;
              r2 = r4;
              if (!(r6 === r5)) { block = 1269; continue; }
              r3 = r3.offline;
              r3 = r3.length;
              r3 = r3 > r5;
              r2 = r4;
              if (!r3) { block = 1269; continue; }
              r2 = r0;
            case 1269:
              handler = -1;
              r0 = {state: null, summary: null};
              r0.state = r2;
              r0.summary = r1;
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

  // F25655
  function make25655(env) {
    return H.capture(function fn25655(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      const value2 = arguments[4];
      scope[4] = value2;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      const value3 = H.generator(make33296(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F25656 · _loop
  function make25656(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_onTaskSettled = value4.onTaskSettled;
      const value5 = make33297(scope);
      const value6 = get_onTaskSettled(arg1, value5);
      const value7 = env[0];
      const get_unsubs = value7.unsubs;
      const get_push = get_unsubs.push;
      Reflect.apply(get_push, get_unsubs, [value6]);
      return void 0;
    }, env);
  }

  // F25657
  function make25657(env) {
    return H.capture(function fn25657(arg1) {
      const value = {deviceId: "", taskId: null};
      value.taskId = arg1;
      return value;
    }, env);
  }

  // F25658
  function make25658(env) {
    return H.capture(function fn25658(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33298(scope));
    }, env);
  }

  // F25659
  function make25659(env) {
    return H.capture(function fn25659() {
      const value = env[0];
      const value2 = {state: "failed", summary: null};
      const value3 = env[1];
      const value4 = value3("localAgentChat.batch.unknown");
      value2.summary = value4;
      return value(value2);
    }, env);
  }

  // F25660
  function make25660(env) {
    return H.capture(function fn25660() {
      return void 0;
    }, env);
  }

  // F25661
  function make25661(env) {
    return H.capture(function fn25661() {
      const value = env[0];
      const value2 = env[3];
      return value(value2);
    }, env);
  }

  // F25662
  function make25662(env) {
    return H.capture(function fn25662() {
      return void 0;
    }, env);
  }

  // F25663
  function make25663(env) {
    return H.capture(function fn25663() {
      const value = env[2];
      const get_watchers = value.watchers;
      const get_delete = get_watchers.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_watchers, [value2]);
      return void 0;
    }, env);
  }

  // F33296 · ?anon_0_
  function make33296(env) {
    return H.capture(function fn33296(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1366; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 4;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = "";
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r15 === r7) { block = 1332; continue; }
            case 60:
              handler = 1284;
              r2 = r4;
              r1[14] = r4;
              r15 = r1[13];
              if (r13 === r15) { block = 1086; continue; }
              if (r5 === r15) { block = 766; continue; }
              if (r4 === r15) { block = 746; continue; }
              if (r7 === r15) { block = 116; continue; }
              r15 = r1[11];
              r6 = r15;
              r1[12] = r13;
              r16 = r1[7];
              H.close(r16, true);
              throw r15;
            case 116:
              handler = 1284;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 718; continue; }
              r15 = r1[9];
              r15[10] = r0;
              r16 = [];
              r15[11] = r16;
              r15 = r15[10];
              r1[8] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[8] = r16;
              r1[7] = r15;
            case 168:
              handler = 1284;
              r16 = r1[8];
              r15 = r1[7];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[7] = r15;
              if (r15 === r12) { block = 295; continue; }
              r15 = r1[9];
              r1[12] = r4;
              r15[12] = r16;
              r15 = r15[12];
              r15 = r15.taskId;
              r18 = r1[9];
              if (r15) { block = 242; continue; }
              r17 = r18[6];
              r16 = r17.push;
              r15 = r18[12];
              r15 = r15.deviceId;
              r15 = Reflect.apply(r16, r17, [r15]);
              block = 289; continue;
            case 242:
              handler = 1284;
              r17 = r18[11];
              r16 = r17.push;
              r15 = {deviceId: null, taskId: null};
              r19 = r18[12];
              r19 = r19.deviceId;
              r15.deviceId = r19;
              r18 = r18[12];
              r18 = r18.taskId;
              r15.taskId = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
            case 289:
              handler = 1284;
              r1[12] = r13;
              block = 168; continue;
            case 295:
              handler = 1284;
              r15 = r1[9];
              r16 = r1[10];
              r17 = {batchId: null, tasks: null, offline: null, snapshots: null, pending: null, snapshot: null, watchers: null, unsubs: null, settled: false, text: null};
              r18 = r15[9];
              r17.batchId = r18;
              r18 = r15[11];
              r17.tasks = r18;
              r18 = r15[6];
              r17.offline = r18;
              r18 = H.globalValue("Map");
              r19 = void 0;
              r23 = r19;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r19;
              r17.snapshots = r18;
              r18 = r15[11];
              r18 = r18.length;
              r17.pending = r18;
              r18 = {state: "running"};
              r17.snapshot = r18;
              r18 = H.globalValue("Set");
              r19 = void 0;
              r23 = r19;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r19;
              r17.watchers = r18;
              r18 = [];
              r17.unsubs = r18;
              r18 = r15[3];
              r17.text = r18;
              r15[13] = r17;
              r20 = r16[3];
              r19 = r20.set;
              r18 = r15[9];
              r17 = r15[13];
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.trackBatch;
              r16 = {batchId: null, ownerChatId: null, taskIds: null, offline: null};
              r18 = r15[9];
              r16.batchId = r18;
              r18 = r15[4];
              r16.ownerChatId = r18;
              r20 = r15[11];
              r19 = r20.map;
              r18 = make37185(r12);
              r18 = Reflect.apply(r19, r20, [r18]);
              r16.taskIds = r18;
              r18 = r15[6];
              r16.offline = r18;
              r18 = Reflect.apply(r17, r12, [r16]);
              r17 = r18.catch;
              r16 = make37186(r12);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15[13];
              r15 = r15.pending;
              if (r15 === r13) { block = 644; continue; }
              r15 = r1[9];
              r16 = r1[10];
              r17 = r16[8];
              r16 = r15[13];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = {batchId: null, tasks: null, offline: null};
              r17 = r15[9];
              r16.batchId = r17;
              r17 = r15[11];
              r16.tasks = r17;
              r15 = r15[6];
              r16.offline = r15;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 644:
              handler = 1284;
              r15 = r1[9];
              r16 = r1[10];
              r17 = r16[10];
              r16 = r15[13];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = {batchId: null, tasks: null, offline: null};
              r17 = r15[9];
              r16.batchId = r17;
              r17 = r15[11];
              r16.tasks = r17;
              r15 = r15[6];
              r16.offline = r15;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 718:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 737:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 746:
              handler = 1284;
              r15 = r1[11];
              r6 = r15;
              r1[12] = r13;
              r16 = r1[5];
              H.close(r16, true);
              throw r15;
            case 766:
              handler = 1284;
              if (r3 === r5) { block = 1077; continue; }
              if (r3 === r4) { block = 1058; continue; }
              r15 = r1[9];
              r16 = r1[10];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[3];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.getDeviceApis;
              r16 = Reflect.apply(r16, r12, []);
              r15[5] = r16;
              r16 = [];
              r15[6] = r16;
              r16 = [];
              r15[7] = r16;
              r15 = r15[0];
              r1[6] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[6] = r16;
              r1[5] = r15;
            case 857:
              handler = 1284;
              r16 = r1[6];
              r15 = r1[5];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[5] = r15;
              if (r15 === r12) { block = 971; continue; }
              r15 = r1[9];
              r1[12] = r5;
              r15[8] = r16;
              r18 = r15[5];
              r15 = r18 == r8;
              r16 = void 0;
              if (r15) { block = 920; continue; }
              r15 = r1[9];
              r17 = r18.get;
              r15 = r15[8];
              r16 = Reflect.apply(r17, r18, [r15]);
            case 920:
              handler = 1284;
              r15 = r1[9];
              if (r16) { block = 947; continue; }
              r18 = r15[6];
              r17 = r18.push;
              r16 = r15[8];
              r16 = Reflect.apply(r17, r18, [r16]);
              block = 965; continue;
            case 947:
              handler = 1284;
              r17 = r15[7];
              r16 = r17.push;
              r15 = r15[8];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 965:
              handler = 1284;
              r1[12] = r13;
              block = 857; continue;
            case 971:
              handler = 1284;
              r15 = r1[9];
              r16 = r1[10];
              r16 = r16[5];
              r16 = Reflect.apply(r16, r12, []);
              r15[9] = r16;
              r17 = H.globalValue("Promise");
              r16 = r17.all;
              r19 = r15[7];
              r18 = r19.map;
              r15 = make37184(r15);
              r15 = Reflect.apply(r15, r12, []);
              r15 = Reflect.apply(r18, r19, [r15]);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1058:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1077:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1086:
              handler = 1284;
              if (r3 === r5) { block = 1275; continue; }
              if (r3 === r4) { block = 1256; continue; }
              r1[10] = r10;
              r15 = H.scope(r10);
              r1[9] = r15;
              r15[3] = r12;
              r15[4] = r12;
              r16 = r1[0];
              r15[0] = r16;
              r16 = r1[1];
              r15[1] = r16;
              r16 = r1[2];
              r15[2] = r16;
              r16 = r1[3];
              if (!(r16 === r12)) { block = 1178; continue; }
              r18 = r10[0];
              r17 = r10[1];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16 = r17.sourceLocalAgentText;
            case 1178:
              handler = 1284;
              r15[3] = r16;
              r16 = r1[4];
              if (!(r16 === r12)) { block = 1193; continue; }
              r16 = r11;
            case 1193:
              handler = 1284;
              r15[4] = r16;
              r15[5] = r12;
              r15[6] = r12;
              r15[7] = r12;
              r15[8] = r12;
              r15[9] = r12;
              r15[10] = r12;
              r15[11] = r12;
              r15[12] = r12;
              r15[13] = r12;
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: void 0, done: false};
              return r15;
            case 1256:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1275:
              handler = 1284;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1284:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[11] = r15;
              r15 = r1[12];
              if (r13 === r15) { block = 1323; continue; }
              if (r5 === r15) { block = 1314; continue; }
              r1[13] = r14;
              block = 60; continue;
            case 1314:
              handler = -1;
              r1[13] = r4;
              block = 60; continue;
            case 1323:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1332:
              handler = -1;
              if (r3 === r5) { block = 1364; continue; }
              if (r3 === r4) { block = 1352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1364:
              handler = -1;
              throw r0;
            case 1366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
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

  // F33297
  function make33297(env) {
    return H.capture(function fn33297(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env.p;
      r3 = r2[0];
      r2 = r3.settled;
      if (!(r2)) {
        r2 = env;
        r6 = arg1;
        r5 = r3.snapshots;
        r4 = r5.set;
        r2 = r2[0];
        r2 = Reflect.apply(r4, r5, [r2, r6]);
        r2 = r3.pending;
        r0 = 1;
        r0 = r2 - r0;
        r3.pending = r0;
        r2 = r3.pending;
        r0 = 0;
        if (!(!(r2 <= r0))) {
          r2 = env.p.p;
          r2 = r2[10];
          r1 = void 0;
          r1 = Reflect.apply(r2, r1, [r3]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33298 · ?anon_0_
  function make33298(env) {
    return H.capture(function fn33298(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 314; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 277; continue; }
              handler = 266;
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
              handler = 266;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 266;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 266;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 238; continue; }
              r7 = env.p;
              r10 = r1[0];
              r9 = r7[3];
              r8 = r9.get;
              r10 = Reflect.apply(r8, r9, [r10]);
              if (r10) { block = 171; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 171:
              handler = 266;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r10.tasks;
              r10 = r11.map;
              r7 = make37187(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 238:
              handler = 266;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 257:
              handler = 266;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 266:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 277:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 300; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 300:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 312:
              handler = -1;
              throw r0;
            case 314:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F37184
  function make37184(env) {
    return H.capture(function fn37184() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38502(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38503(scope);
    }, env);
  }

  // F37185
  function make37185(env) {
    return H.capture(function fn37185(arg1) {
      return arg1.taskId;
    }, env);
  }

  // F37186
  function make37186(env) {
    return H.capture(function fn37186() {
      return void 0;
    }, env);
  }

  // F37187
  function make37187(env) {
    return H.capture(function fn37187(arg1) {
      const get_taskId = arg1.taskId;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_stop = value4.stop;
      return get_stop(get_taskId);
    }, env);
  }

  // F38502
  function make38502(env) {
    return H.capture(function fn38502(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make39010(scope));
    }, env);
  }

  // F38503
  function make38503(env) {
    return H.capture(function fn38503(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F39010 · ?anon_0_
  function make39010(env) {
    return H.capture(function fn39010(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 458; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r8 = env.p;
              r10 = void 0;
              r9 = r8.p.p;
              r8 = r8.p;
              if (r6 === r7) { block = 424; continue; }
            case 57:
              handler = 396;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 223; continue; }
              if (r5 === r6) { block = 178; continue; }
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 146; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r12 = {deviceId: null, taskId: null};
              r13 = r6[0];
              r12.deviceId = r13;
              r6 = r6[1];
              r6 = r6.taskId;
              r12.taskId = r6;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 146:
              handler = 396;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 169:
              handler = 396;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 178:
              handler = 396;
              r6 = r1[1];
              r1[3] = r11;
              r12 = {deviceId: null, taskId: ""};
              r6 = r6[0];
              r12.deviceId = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 223:
              handler = 396;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 368; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r6[1] = r10;
              r1[3] = r5;
              r12 = r9[0];
              r6 = r9[1];
              r6 = r6[4];
              r6 = Reflect.apply(r12, r10, [r6]);
              r16 = r6.dispatch;
              r23 = r8[1];
              r22 = r8[2];
              r21 = r8[3];
              r20 = r8[4];
              r6 = {batchId: null, batchTotal: null};
              r18 = r8[9];
              r6.batchId = r18;
              r18 = r8[7];
              r18 = r18.length;
              r6.batchTotal = r18;
              r25 = void 0;
              r24 = r17;
              r19 = r6;
              r12 = Reflect.apply(r16, r25, [r24, r23, r22, r21, r20, r19]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 368:
              handler = 396;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 387:
              handler = 396;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 396:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 415; continue; }
              r1[2] = r5;
              block = 57; continue;
            case 415:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 424:
              handler = -1;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 444; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 444:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 456:
              handler = -1;
              throw r0;
            case 458:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2139(void 0);
};
