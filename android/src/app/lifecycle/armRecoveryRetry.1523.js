// Metro 1523 · armRecoveryRetry
module.exports = function(H) {
  // F1524
  function make1524(env) {
    return H.capture(function module1523(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r8 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r1 = void 0;
      r3 = make10964(r1);
      r4[15] = r3;
      r3 = make10965(r1);
      r4[19] = r3;
      r3 = make10966(r4);
      r4[20] = r3;
      r3 = make10967(r4);
      r4[21] = r3;
      r3 = make10968(r4);
      r4[22] = r3;
      r3 = make10969(r4);
      r4[23] = r3;
      r3 = make10970(r4);
      r4[24] = r3;
      r3 = make10977(r4);
      r4[25] = r3;
      r3 = make10978(r4);
      r4[26] = r3;
      r3 = make10979(r4);
      r4[27] = r3;
      r3 = make10980(r4);
      r4[28] = r3;
      r3 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r8, r9, r7]);
      r7 = make10986(r4);
      r8.armRecoveryRetry = r7;
      r7 = make10976(r4);
      r8.forceResume = r7;
      r7 = make10983(r4);
      r8.isAppActive = r7;
      r7 = make10985(r4);
      r8.lastLeftBackgroundAt = r7;
      r7 = make10982(r4);
      r8.onAppLeave = r7;
      r7 = make10981(r4);
      r8.onAppResume = r7;
      r7 = make10971(r4);
      r8.reportResumeStage = r7;
      r7 = make10984(r4);
      r8.resumeGeneration = r7;
      r7 = make10972(r4);
      r8.resumeProgress = r7;
      r7 = make10974(r4);
      r8.setResumeOnlineCount = r7;
      r7 = make10973(r4);
      r8.setResumeTargetCount = r7;
      r7 = make10975(r4);
      r8.subscribeResumeProgress = r7;
      r7 = r5[0];
      r9 = Reflect.apply(r6, r1, [r7]);
      r8 = r9.default;
      r7 = r5[1];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[2] = r7;
      r5 = r5[2];
      r5 = Reflect.apply(r6, r1, [r5]);
      r4[3] = r5;
      r0 = 1200;
      r4[4] = r0;
      r2 = false;
      r4[5] = r2;
      r2 = null;
      r4[6] = r2;
      r5 = r5.AppState;
      r5 = r5.currentState;
      if (!(r5)) {
        r5 = "active";
      }
      r4[7] = r5;
      r0 = 0;
      r4[8] = r0;
      r4[9] = r0;
      r4[10] = r0;
      r4[11] = r0;
      r4[12] = r0;
      r4[13] = r0;
      r4[14] = r2;
      r5 = H.globalValue("Set");
      r6 = void 0;
      r15 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[16] = r5;
      r5 = H.globalValue("Set");
      r6 = void 0;
      r15 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[17] = r5;
      r3 = H.globalValue("Set");
      r5 = void 0;
      r15 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[18] = r3;
      return r1;
    }, env);
  }

  // F10964 · noteResume
  function make10964(env) {
    return H.capture(function noteResume(arg1) {
      return void 0;
    }, env);
  }

  // F10965 · progressOf
  function make10965(env) {
    return H.capture(function progressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = null;
      if (!(r3 === r0)) {
        r1 = r3.stallTimer;
        r2 = "recovering";
        if (!(!(r1 === r0))) {
          r2 = "stalled";
        }
        r1 = {phase: null, kind: null, gapMs: null, startedAt: null, online: null, offline: null, stages: null};
        r1.phase = r2;
        r2 = r3.kind;
        r1.kind = r2;
        r2 = r3.gapMs;
        r1.gapMs = r2;
        r2 = r3.startedAt;
        r1.startedAt = r2;
        r2 = r3.online;
        r1.online = r2;
        r2 = r3.offline;
        r1.offline = r2;
        r2 = {};
        r4 = r3.stages;
        r5 = r2;
        r3 = H.spread(r5, r4);
        r1.stages = r2;
        return r1;
      }
      return r0;
    }, env);
  }

  // F10966 · notifyProgress
  function make10966(env) {
    return H.capture(function notifyProgress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r3 = r1[19];
              r2 = r1[14];
              r3 = Reflect.apply(r3, r0, [r2]);
              r8 = r1[18];
              r5 = [];
              r7 = 0;
              r9 = r5;
              r1 = H.append(r9, r8, r7);
              r1 = r5;
              r2 = H.begin(r1);
            case 43:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 81; continue; }
              handler = 74;
              r4 = r5;
              handler = 70;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 72; continue;
            case 70:
              handler = 74;
              r5 = caught;
            case 72:
              handler = 74;
              block = 43; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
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

  // F10967 · finishRound
  function make10967(env) {
    return H.capture(function finishRound(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r6 = H.scope(null);
      r5 = r3[14];
      r6[0] = r5;
      r2 = null;
      if (!(r5 === r2)) {
        r4 = r5.stallTimer;
        if (!(r4 === r2)) {
          r4 = globalThis;
          r7 = H.globalValue("clearTimeout");
          r4 = r5.stallTimer;
          r1 = void 0;
          r4 = Reflect.apply(r7, r1, [r4]);
        }
        r4 = r5.retryTimer;
        if (!(r4 === r2)) {
          r4 = globalThis;
          r7 = H.globalValue("clearTimeout");
          r4 = r5.retryTimer;
          r1 = void 0;
          r4 = Reflect.apply(r7, r1, [r4]);
        }
        r5.stallTimer = r2;
        r5.retryTimer = r2;
        r3[14] = r2;
        r4 = r5.kind;
        r4 = r5.gapMs;
        r4 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r10 = H.globalValue("Date");
        r7 = r10.now;
        r10 = Reflect.apply(r7, r10, []);
        r7 = r5.startedAt;
        r7 = r10 - r7;
        r0 = 0;
        r7 = Reflect.apply(r8, r9, [r0, r7]);
        r11 = r5.stages;
        r12 = {};
        r7 = H.spread(r12, r11);
        r7 = r5.autoRetries;
        r9 = ["network", "signal", "list", "stream"];
        r8 = r9.filter;
        r7 = make22897(r6);
        r8 = Reflect.apply(r8, r9, [r7]);
        r7 = r8.map;
        r6 = make22898(r6);
        r8 = Reflect.apply(r7, r8, [r6]);
        r7 = r8.join;
        r6 = " ";
        r6 = Reflect.apply(r7, r8, [r6]);
        r7 = H.globalValue("Date");
        r6 = r7.now;
        r8 = Reflect.apply(r6, r7, []);
        r5 = r5.startedAt;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r5 = r8 - r5;
        r7 = Reflect.apply(r6, r7, [r0, r5]);
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "ms";
        r4 = "";
        r4 = Reflect.apply(r6, r4, [r7, r5]);
        r3 = r3[20];
        r2 = void 0;
        r1 = Reflect.apply(r3, r2, []);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F10968 · stallRound
  function make10968(env) {
    return H.capture(function stallRound() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = H.scope(env);
      r4 = r5[14];
      r6[0] = r4;
      r2 = null;
      if (!(r4 === r2)) {
        r8 = r5[7];
        r7 = "active";
        if (!(!(r8 === r7))) {
          r4.stallTimer = r2;
          r9 = r5[0];
          r7 = r5[1];
          r8 = r7[3];
          r1 = void 0;
          r8 = Reflect.apply(r9, r1, [r8]);
          r8 = r8.isNetworkOnline;
          r10 = Reflect.apply(r8, r1, []);
          r8 = "network";
          if (r10) {
            r10 = r5[9];
            r0 = 0;
            r3 = r10 > r0;
            r10 = "device";
            if (r3) {
              r10 = null;
            }
            r8 = r10;
          }
          r4.offline = r8;
          r8 = r4.offline;
          if (!(!(r8 === r2))) {
            r11 = ["signal", "list", "stream"];
            r10 = r11.filter;
            r8 = make22899(r6);
            r8 = Reflect.apply(r10, r11, [r8]);
            r10 = r4.autoRetries;
            r8 = r7[4];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.RECOVERY_RETRY_LIMIT;
            if (!(!(r10 < r8))) {
              r8 = r4.autoRetries;
              r0 = 1;
              r8 = r8 + r0;
              r4.autoRetries = r8;
              r8 = globalThis;
              r8 = H.globalValue("setTimeout");
              r7 = r7[4];
              r7 = Reflect.apply(r9, r1, [r7]);
              r7 = r7.RESUME_AUTO_RETRY_MS;
              r6 = make22900(r6);
              r6 = Reflect.apply(r8, r1, [r6, r7]);
              r4.retryTimer = r6;
            }
            r6 = r5[20];
            r3 = Reflect.apply(r6, r1, []);
            return r1;
          }
          r5 = r5[20];
          r3 = Reflect.apply(r5, r1, []);
          return r1;
        }
        r4.stallTimer = r2;
        r5 = r4.kind;
        r4 = r4.gapMs;
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F10969 · replayRound
  function make10969(env) {
    return H.capture(function replayRound(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = r8[14];
            r2 = null;
            if (r7 === r2) { block = 390; continue; }
            r6 = arg1;
            r1 = r8[13];
            r0 = 1;
            r0 = r1 + r0;
            r8[13] = r0;
            r5 = "manual";
            r3 = r6 === r5;
            if (!r3) { block = 251; continue; }
            r5 = r7.retryTimer;
            if (r5 === r2) { block = 85; continue; }
            r5 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r5 = r7.retryTimer;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r7.retryTimer = r2;
          case 85:
            r0 = 0;
            r7.autoRetries = r0;
            r10 = r8[0];
            r5 = r8[1];
            r6 = r5[3];
            r1 = void 0;
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.isNetworkOnline;
            r9 = Reflect.apply(r6, r1, []);
            r6 = "network";
            if (!r9) { block = 149; continue; }
            r9 = r8[9];
            r4 = r9 > r0;
            r9 = "device";
            if (!r4) { block = 146; continue; }
            r9 = null;
          case 146:
            r6 = r9;
          case 149:
            r7.offline = r6;
            r6 = r7.offline;
            if (r6 === r2) { block = 202; continue; }
            r6 = r7.stallTimer;
            if (r6 === r2) { block = 251; continue; }
            r6 = globalThis;
            r9 = H.globalValue("clearTimeout");
            r6 = r7.stallTimer;
            r6 = Reflect.apply(r9, r1, [r6]);
            r7.stallTimer = r2;
            block = 251; continue;
          case 202:
            r6 = r7.stallTimer;
            if (!(r6 === r2)) { block = 251; continue; }
            r6 = globalThis;
            r9 = H.globalValue("setTimeout");
            r6 = r8[22];
            r5 = r5[4];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.RESUME_STALLED_MS;
            r5 = Reflect.apply(r9, r1, [r6, r5]);
            r7.stallTimer = r5;
          case 251:
            r5 = H.scope(env);
            r1 = r8[13];
            r5[0] = r1;
            r6 = r7.autoRetries;
            r6 = r7.kind;
            r6 = r7.gapMs;
            r9 = r8[0];
            r6 = r8[1];
            r6 = r6[3];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.recheckNetwork;
            r9 = Reflect.apply(r6, r1, []);
            r6 = r9.then;
            r5 = make22901(r5);
            r9 = Reflect.apply(r6, r9, [r5]);
            r6 = r9.catch;
            r5 = make22902(r1);
            r5 = Reflect.apply(r6, r9, [r5]);
            r6 = r8[25];
            r5 = {generation: null, kind: null, gapMs: null, manual: null};
            r2 = r8[13];
            r5.generation = r2;
            r8 = r7.kind;
            r5.kind = r8;
            r7 = r7.gapMs;
            r5.gapMs = r7;
            r5.manual = r3;
            r3 = Reflect.apply(r6, r1, [r5]);
            return r1;
          case 390:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F10970 · beginRound
  function make10970(env) {
    return H.capture(function beginRound(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r5 = r4[14];
      r2 = null;
      if (!(r5 === r2)) {
        r6 = r5.stallTimer;
        if (!(r6 === r2)) {
          r6 = globalThis;
          r7 = H.globalValue("clearTimeout");
          r6 = r5.stallTimer;
          r1 = void 0;
          r6 = Reflect.apply(r7, r1, [r6]);
        }
        r6 = r5.retryTimer;
        if (!(r6 === r2)) {
          r6 = globalThis;
          r7 = H.globalValue("clearTimeout");
          r6 = r5.retryTimer;
          r1 = void 0;
          r6 = Reflect.apply(r7, r1, [r6]);
        }
        r5.stallTimer = r2;
        r5.retryTimer = r2;
      }
      r9 = r4[0];
      r5 = r4[1];
      r6 = r5[3];
      r1 = void 0;
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = r6.isNetworkOnline;
      r6 = Reflect.apply(r6, r1, []);
      r8 = "network";
      if (r6) {
        r6 = r4[9];
        r0 = 0;
        r3 = r6 > r0;
        r6 = "device";
        if (r3) {
          r6 = null;
        }
        r8 = r6;
      }
      r10 = arg1;
      r7 = arg2;
      r6 = {kind: null, gapMs: null, startedAt: null, online: null, offline: null, stages: null, stallTimer: null, retryTimer: null, autoRetries: 0};
      r6.kind = r10;
      r6.gapMs = r7;
      r7 = globalThis;
      r11 = H.globalValue("Date");
      r10 = r11.now;
      r10 = Reflect.apply(r10, r11, []);
      r6.startedAt = r10;
      r6.offline = r8;
      r10 = {};
      r6.stages = r10;
      r4[14] = r6;
      if (!(!(r8 === r2))) {
        r8 = H.globalValue("setTimeout");
        r7 = r4[22];
        r5 = r5[4];
        r5 = Reflect.apply(r9, r1, [r5]);
        r5 = r5.RESUME_STALLED_MS;
        r5 = Reflect.apply(r8, r1, [r7, r5]);
        r6.stallTimer = r5;
      }
      r4 = r4[20];
      r2 = Reflect.apply(r4, r1, []);
      return r1;
    }, env);
  }

  // F10971 · reportResumeStage
  function make10971(env) {
    return H.capture(function reportResumeStage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[14];
            r0 = null;
            if (r4 === r0) { block = 183; continue; }
            r3 = arg3;
            r0 = void 0;
            if (r3 === r0) { block = 36; continue; }
            r1 = r2[13];
            if (!(r3 === r1)) { block = 183; continue; }
          case 36:
            r3 = arg2;
            if (r3 === r0) { block = 49; continue; }
            r4.online = r3;
          case 49:
            r4 = arg1;
            r3 = r2[14];
            r3 = r3.stages;
            r3 = r3[r4];
            if (!(r3 === r0)) { block = 101; continue; }
            r3 = r2[14];
            r5 = r3.stages;
            r3 = globalThis;
            r6 = H.globalValue("Date");
            r3 = r6.now;
            r3 = Reflect.apply(r3, r6, []);
            r5[r4] = r3;
          case 101:
            r3 = r2[14];
            r3 = r3.stages;
            r3 = r3[r4];
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[4];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.resumePickedUp;
            r3 = r2[14];
            r3 = r3.stages;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3) { block = 166; continue; }
            r3 = r2[20];
            r1 = Reflect.apply(r3, r0, []);
            block = 181; continue;
          case 166:
            r3 = r2[21];
            r2 = "picked-up";
            r1 = Reflect.apply(r3, r0, [r2]);
          case 181:
            return r0;
          case 183:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10972 · resumeProgress
  function make10972(env) {
    return H.capture(function resumeProgress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[14];
      r0 = null;
      r1 = null;
      if (!(r4 === r1)) {
        r2 = r4.stallTimer;
        r3 = "recovering";
        if (!(!(r2 === r0))) {
          r3 = "stalled";
        }
        r2 = {phase: null, kind: null, gapMs: null, startedAt: null, online: null, offline: null, stages: null};
        r2.phase = r3;
        r3 = r4.kind;
        r2.kind = r3;
        r3 = r4.gapMs;
        r2.gapMs = r3;
        r3 = r4.startedAt;
        r2.startedAt = r3;
        r3 = r4.online;
        r2.online = r3;
        r3 = r4.offline;
        r2.offline = r3;
        r3 = {};
        r5 = r4.stages;
        r6 = r3;
        r4 = H.spread(r6, r5);
        r2.stages = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10973 · setResumeTargetCount
  function make10973(env) {
    return H.capture(function setResumeTargetCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r4 = Reflect.apply(r3, r4, [r5]);
      r0 = 0;
      r3 = 0;
      if (r4) {
        r1 = r5 > r0;
        r3 = 0;
        if (r1) {
          r4 = H.globalValue("Math");
          r2 = r4.floor;
          r3 = Reflect.apply(r2, r4, [r5]);
        }
      }
      r2 = env;
      r4 = r2[8];
      if (!(r3 === r4)) {
        r2[8] = r3;
        if (!(!(r3 === r0))) {
          r3 = r2[21];
          r2 = "unpaired";
          r1 = void 0;
          r1 = Reflect.apply(r3, r1, [r2]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F10974 · setResumeOnlineCount
  function make10974(env) {
    return H.capture(function setResumeOnlineCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg1;
      r7 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r8]);
      r0 = 0;
      r5 = 0;
      if (r4) {
        r1 = r8 > r0;
        r5 = 0;
        if (r1) {
          r6 = H.globalValue("Math");
          r4 = r6.floor;
          r5 = Reflect.apply(r4, r6, [r8]);
        }
      }
      r4 = env;
      r6 = r4[9];
      if (!(r5 === r6)) {
        r4[9] = r5;
        r6 = r4[14];
        r2 = null;
        if (!(r6 === r2)) {
          r9 = r4[0];
          r5 = r4[1];
          r8 = r5[3];
          r1 = void 0;
          r8 = Reflect.apply(r9, r1, [r8]);
          r8 = r8.isNetworkOnline;
          r10 = Reflect.apply(r8, r1, []);
          r8 = "network";
          if (r10) {
            r10 = r4[9];
            r3 = r10 > r0;
            r10 = "device";
            if (r3) {
              r10 = null;
            }
            r8 = r10;
          }
          r10 = r6.offline;
          if (!(r8 === r10)) {
            r6.offline = r8;
            r10 = r6.stallTimer;
            if (!(r10 === r2)) {
              r11 = H.globalValue("clearTimeout");
              r10 = r6.stallTimer;
              r10 = Reflect.apply(r11, r1, [r10]);
              r6.stallTimer = r2;
            }
            r10 = r6.retryTimer;
            if (!(r10 === r2)) {
              r11 = H.globalValue("clearTimeout");
              r10 = r6.retryTimer;
              r10 = Reflect.apply(r11, r1, [r10]);
              r6.retryTimer = r2;
            }
            if (!(!(r8 === r2))) {
              r8 = H.globalValue("setTimeout");
              r7 = r4[22];
              r5 = r5[4];
              r5 = Reflect.apply(r9, r1, [r5]);
              r5 = r5.RESUME_STALLED_MS;
              r5 = Reflect.apply(r8, r1, [r7, r5]);
              r6.stallTimer = r5;
            }
            r4 = r4[20];
            r2 = Reflect.apply(r4, r1, []);
            return r1;
          }
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F10975 · subscribeResumeProgress
  function make10975(env) {
    return H.capture(function subscribeResumeProgress(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[18];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22903(scope);
    }, env);
  }

  // F10976 · forceResume
  function make10976(env) {
    return H.capture(function forceResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = r3[0];
      r5 = r3[1];
      r4 = r5[4];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r7 = r4.resumeHasTarget;
      r4 = r3[8];
      r4 = Reflect.apply(r7, r1, [r4]);
      if (!(r4)) {
        return r1;
      }
      r4 = r3[14];
      r2 = null;
      if (!(!(r4 === r2))) {
        r4 = H.scope(env);
        r9 = r3[24];
        r8 = r3[12];
        r7 = "long";
        r2 = Reflect.apply(r9, r1, [r7, r8]);
        r2 = r3[13];
        r0 = 1;
        r0 = r2 + r0;
        r3[13] = r0;
        r4[0] = r0;
        r5 = r5[3];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.recheckNetwork;
        r6 = Reflect.apply(r5, r1, []);
        r5 = r6.then;
        r4 = make22904(r4);
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.catch;
        r4 = make22905(r1);
        r4 = Reflect.apply(r5, r6, [r4]);
        r5 = r3[25];
        r4 = {generation: null, kind: "long", gapMs: null, manual: true};
        r2 = r3[13];
        r4.generation = r2;
        r6 = r3[12];
        r4.gapMs = r6;
        r2 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r4 = r3[23];
      r3 = "manual";
      r2 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F10977 · emitResume
  function make10977(env) {
    return H.capture(function emitResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r6 = r1[0];
              r2 = r1[1];
              r5 = r2[5];
              r5 = Reflect.apply(r6, r0, [r5]);
              r7 = r5.setResumeWorkActive;
              r5 = true;
              r5 = Reflect.apply(r7, r0, [r5]);
              r5 = r2[6];
              r5 = Reflect.apply(r6, r0, [r5]);
              r5 = r5.beginNativeRecovery;
              r7 = globalThis;
              r8 = H.globalValue("Math");
              r7 = r8.min;
              r2 = r2[7];
              r2 = Reflect.apply(r6, r0, [r2]);
              r2 = r2.currentLoadBudget;
              r2 = Reflect.apply(r2, r0, []);
              r6 = r2.resumeChannelLimit;
              r2 = 3;
              r2 = Reflect.apply(r7, r8, [r2, r6]);
              r2 = Reflect.apply(r5, r0, [r3, r2]);
              r2 = r1[26];
              r2 = Reflect.apply(r2, r0, [r3]);
              r10 = r1[16];
              r5 = [];
              r9 = 0;
              r11 = r5;
              r1 = H.append(r11, r10, r9);
              r1 = r5;
              r2 = H.begin(r1);
            case 140:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 178; continue; }
              handler = 171;
              r4 = r5;
              handler = 167;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 169; continue;
            case 167:
              handler = 171;
              r5 = caught;
            case 169:
              handler = 171;
              block = 140; continue;
            case 171:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 178:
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

  // F10978 · reconcileDownloadsOnResume
  function make10978(env) {
    return H.capture(function reconcileDownloadsOnResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r5 = r4[0];
      r3 = r4[1];
      r6 = r3[8];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.canListPending;
      r6 = Reflect.apply(r6, r0, []);
      if (!(r6)) {
        return r0;
      }
      r3 = r3[5];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.runResumeWork;
      r6 = r2.generation;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r2 = "download-reconcile:";
      r2 = Reflect.apply(r5, r2, [r6]);
      r1 = H.scope(r1);
      r1[0] = r0;
      r4 = r4[2];
      r5 = r4.default;
      r4 = make31848(r1);
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[0] = r4;
      r1 = make31849(r1);
      r3 = Reflect.apply(r3, r0, [r2, r1]);
      r2 = r3.catch;
      r1 = make22906(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F10979 · emitLeave
  function make10979(env) {
    return H.capture(function emitLeave() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r4 = r1[0];
              r2 = r1[1];
              r5 = r2[5];
              r5 = Reflect.apply(r4, r0, [r5]);
              r6 = r5.setResumeWorkActive;
              r5 = false;
              r5 = Reflect.apply(r6, r0, [r5]);
              r7 = r1[15];
              r6 = {backgroundedAt: null};
              r5 = r1[10];
              r6.backgroundedAt = r5;
              r5 = "leave";
              r5 = Reflect.apply(r7, r0, [r5, r6]);
              r5 = r2[10];
              r5 = Reflect.apply(r4, r0, [r5]);
              r6 = r5.setRouteSwitchSuspended;
              r5 = true;
              r5 = Reflect.apply(r6, r0, [r5]);
              r2 = r2[6];
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r2.cancelNativeRecovery;
              r2 = Reflect.apply(r2, r0, []);
              r9 = r1[17];
              r4 = [];
              r8 = 0;
              r10 = r4;
              r1 = H.append(r10, r9, r8);
              r1 = r4;
              r2 = H.begin(r1);
            case 129:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 166; continue; }
              handler = 159;
              r3 = r4;
              handler = 155;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 157; continue;
            case 155:
              handler = 159;
              r4 = caught;
            case 157:
              handler = 159;
              block = 129; continue;
            case 159:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 166:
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

  // F10980 · handleAppStateChange
  function make10980(env) {
    return H.capture(function handleAppStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r7 = r5[7];
            r6 = "active";
            r4 = r7 === r6;
            r2 = r8 === r6;
            if (!r2) { block = 31; continue; }
            if (r4) { block = 542; continue; }
          case 31:
            r5[7] = r8;
            r11 = r5[0];
            r7 = r5[1];
            r9 = r7[11];
            r1 = void 0;
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r9.noteForegroundChange;
            r9 = Reflect.apply(r9, r1, [r2]);
            if (!r2) { block = 90; continue; }
            r9 = r7[10];
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r9.setRouteSwitchSuspended;
            r2 = false;
            r9 = Reflect.apply(r9, r1, [r2]);
          case 90:
            if (!(r8 === r6)) { block = 481; continue; }
            r10 = globalThis;
            r8 = H.globalValue("Date");
            r6 = r8.now;
            r13 = Reflect.apply(r6, r8, []);
            r6 = r5[14];
            r2 = null;
            if (r6 === r2) { block = 149; continue; }
            r6 = r6.stallTimer;
            if (!(r6 === r2)) { block = 149; continue; }
            r8 = r5[21];
            r6 = "resumed";
            r3 = Reflect.apply(r8, r1, [r6]);
          case 149:
            r6 = r5[10];
            r0 = 0;
            r3 = r6 > r0;
            r12 = 0;
            if (!r3) { block = 189; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r6 = r5[10];
            r6 = r13 - r6;
            r12 = Reflect.apply(r8, r9, [r0, r6]);
          case 189:
            r6 = H.scope(env);
            r6[0] = r12;
            r8 = r7[4];
            r8 = Reflect.apply(r11, r1, [r8]);
            r9 = r8.resumeKindOf;
            if (r12 > r0) { block = 221; continue; }
            r14 = r5[10];
            block = 225; continue;
          case 221:
            r14 = r13 - r12;
          case 225:
            r8 = {backgroundedAt: null, now: null};
            r8.backgroundedAt = r14;
            r8.now = r13;
            r9 = Reflect.apply(r9, r1, [r8]);
            r5[10] = r0;
            if (!(r9 == r2)) { block = 256; continue; }
            r9 = "brief";
          case 256:
            r6[1] = r9;
            r8 = "long";
            r2 = r9 === r8;
            if (!r2) { block = 292; continue; }
            r8 = r7[12];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.rebuildTcpForwards;
            r8 = Reflect.apply(r8, r1, []);
          case 292:
            r3 = r5[13];
            r0 = 1;
            r0 = r3 + r0;
            r5[13] = r0;
            r5[12] = r12;
            if (!r2) { block = 351; continue; }
            r8 = r7[4];
            r8 = Reflect.apply(r11, r1, [r8]);
            r13 = r8.resumeHasTarget;
            r8 = r5[8];
            r8 = Reflect.apply(r13, r1, [r8]);
            if (!r8) { block = 351; continue; }
            r8 = r5[24];
            r2 = Reflect.apply(r8, r1, [r9, r12]);
          case 351:
            r2 = r5[13];
            r6[2] = r2;
            r9 = H.globalValue("Promise");
            r8 = r9.race;
            r7 = r7[3];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.recheckNetwork;
            r11 = Reflect.apply(r7, r1, []);
            r7 = [];
            r7[0] = r11;
            r12 = H.globalValue("Promise");
            r11 = void 0;
            r16 = make22907(r5);
            r17 = r11;
            r10 = Reflect.construct(r12, [r16]);
            r10 = H.isObject(r10) ? r10 : r11;
            r7[1] = r10;
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.then;
            r7 = make22908(r6);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.catch;
            r7 = make22909(r1);
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r8.finally;
            r6 = make22910(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            return r1;
          case 481:
            r6 = r5[10];
            r0 = 0;
            if (!(r6 === r0)) { block = 516; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r5[10] = r6;
            r5[11] = r6;
          case 516:
            if (!r4) { block = 527; continue; }
            r6 = r5[27];
            r4 = Reflect.apply(r6, r1, []);
          case 527:
            r6 = r5[21];
            r5 = "leave";
            r4 = Reflect.apply(r6, r1, [r5]);
            return r1;
          case 542:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F10981 · onAppResume
  function make10981(env) {
    return H.capture(function onAppResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r6 = r5[16];
      r4 = r6.add;
      r4 = Reflect.apply(r4, r6, [r7]);
      r1 = r5[5];
      if (!(r1)) {
        r1 = true;
        r5[5] = r1;
        r4 = r5[3];
        r6 = r4.AppState;
        r6 = r6.currentState;
        if (!(r6)) {
          r6 = "active";
        }
        r5[7] = r6;
        r7 = r5[0];
        r6 = r5[1];
        r6 = r6[5];
        r2 = void 0;
        r6 = Reflect.apply(r7, r2, [r6]);
        r6 = r6.setResumeWorkActive;
        r8 = r5[7];
        r7 = "active";
        r1 = r8 === r7;
        r6 = Reflect.apply(r6, r2, [r1]);
        r0 = 0;
        r5[10] = r0;
        r8 = r4.AppState;
        r7 = r8.addEventListener;
        r6 = r5[28];
        r4 = "change";
        r4 = Reflect.apply(r7, r8, [r4, r6]);
        r5[6] = r4;
      }
      r3 = make22911(r3);
      return r3;
    }, env);
  }

  // F10982 · onAppLeave
  function make10982(env) {
    return H.capture(function onAppLeave(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r6 = r5[17];
      r4 = r6.add;
      r4 = Reflect.apply(r4, r6, [r7]);
      r1 = r5[5];
      if (!(r1)) {
        r1 = true;
        r5[5] = r1;
        r4 = r5[3];
        r6 = r4.AppState;
        r6 = r6.currentState;
        if (!(r6)) {
          r6 = "active";
        }
        r5[7] = r6;
        r7 = r5[0];
        r6 = r5[1];
        r6 = r6[5];
        r2 = void 0;
        r6 = Reflect.apply(r7, r2, [r6]);
        r6 = r6.setResumeWorkActive;
        r8 = r5[7];
        r7 = "active";
        r1 = r8 === r7;
        r6 = Reflect.apply(r6, r2, [r1]);
        r0 = 0;
        r5[10] = r0;
        r8 = r4.AppState;
        r7 = r8.addEventListener;
        r6 = r5[28];
        r4 = "change";
        r4 = Reflect.apply(r7, r8, [r4, r6]);
        r5[6] = r4;
      }
      r3 = make22912(r3);
      return r3;
    }, env);
  }

  // F10983 · isAppActive
  function make10983(env) {
    return H.capture(function isAppActive() {
      const value = env[7];
      return value === "active";
    }, env);
  }

  // F10984 · resumeGeneration
  function make10984(env) {
    return H.capture(function resumeGeneration() {
      return env[13];
    }, env);
  }

  // F10985 · lastLeftBackgroundAt
  function make10985(env) {
    return H.capture(function lastLeftBackgroundAt() {
      return env[11];
    }, env);
  }

  // F10986 · armRecoveryRetry
  function make10986(env) {
    return H.capture(function armRecoveryRetry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r6 = r4.budgetMs;
      r2 = null;
      if (!(!(r6 == r2))) {
        r8 = r5[0];
        r7 = r5[1];
        r7 = r7[4];
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r6 = r7.RECOVERY_ROUND_BUDGET_MS;
      }
      r3[1] = r6;
      r4 = r4.limit;
      if (!(!(r4 == r2))) {
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[4];
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        r4 = r5.RECOVERY_RETRY_LIMIT;
      }
      r3[2] = r4;
      r1 = false;
      r3[3] = r1;
      r0 = 0;
      r3[4] = r0;
      r3[5] = r2;
      r5 = make22913(r3);
      r3[6] = r5;
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, [r5, r6]);
      r3[5] = r4;
      r3 = make22914(r3);
      return r3;
    }, env);
  }

  // F22897
  function make22897(env) {
    return H.capture(function fn22897(arg1) {
      const value = env[0];
      const get_stages = value.stages;
      const value2 = get_stages[arg1];
      return value2 !== void 0;
    }, env);
  }

  // F22898
  function make22898(env) {
    return H.capture(function fn22898(arg1) {
      const value = env[0];
      const get_stages = value.stages;
      const value2 = get_stages[arg1];
      const get_startedAt = value.startedAt;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value3 = value2 - get_startedAt;
      const value4 = Reflect.apply(get_max, global_Math, [0, value3]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "", [value4, "ms"]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      return Reflect.apply(get_concat2, "", [arg1, "=+", value5]);
    }, env);
  }

  // F22899
  function make22899(env) {
    return H.capture(function fn22899(arg1) {
      const value = env[0];
      const get_stages = value.stages;
      const value2 = get_stages[arg1];
      return value2 === void 0;
    }, env);
  }

  // F22900
  function make22900(env) {
    return H.capture(function fn22900() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env.p;
      r3 = r2[14];
      r4 = env;
      r4 = r4[0];
      if (!(!(r3 === r4))) {
        r0 = null;
        r4.retryTimer = r0;
        r3 = globalThis;
        r6 = H.globalValue("setTimeout");
        r5 = r2[22];
        r7 = r2[0];
        r3 = r2[1];
        r3 = r3[4];
        r0 = void 0;
        r3 = Reflect.apply(r7, r0, [r3]);
        r3 = r3.RESUME_STALLED_MS;
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r4.stallTimer = r3;
        r3 = r2[20];
        r1 = Reflect.apply(r3, r0, []);
        r3 = r2[23];
        r2 = "auto";
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22901
  function make22901(env) {
    return H.capture(function fn22901(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = env;
            r2 = r4[0];
            r5 = r3[14];
            r0 = null;
            if (r5 === r0) { block = 188; continue; }
            r0 = void 0;
            if (r2 === r0) { block = 40; continue; }
            r1 = r3[13];
            if (!(r2 === r1)) { block = 188; continue; }
          case 40:
            r4 = arg1;
            if (r4 === r0) { block = 53; continue; }
            r5.online = r4;
          case 53:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            if (!(r4 === r0)) { block = 106; continue; }
            r4 = r3[14];
            r5 = r4.stages;
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            r5.network = r4;
          case 106:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[4];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.resumePickedUp;
            r4 = r3[14];
            r4 = r4.stages;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 173; continue; }
            r4 = r3[20];
            r1 = Reflect.apply(r4, r0, []);
            block = 188; continue;
          case 173:
            r4 = r3[21];
            r3 = "picked-up";
            r0 = Reflect.apply(r4, r0, [r3]);
          case 188:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22902
  function make22902(env) {
    return H.capture(function fn22902() {
      return void 0;
    }, env);
  }

  // F22903
  function make22903(env) {
    return H.capture(function fn22903() {
      const get_p = env.p;
      const value = get_p[18];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22904
  function make22904(env) {
    return H.capture(function fn22904(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = env;
            r2 = r4[0];
            r5 = r3[14];
            r0 = null;
            if (r5 === r0) { block = 188; continue; }
            r0 = void 0;
            if (r2 === r0) { block = 40; continue; }
            r1 = r3[13];
            if (!(r2 === r1)) { block = 188; continue; }
          case 40:
            r4 = arg1;
            if (r4 === r0) { block = 53; continue; }
            r5.online = r4;
          case 53:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            if (!(r4 === r0)) { block = 106; continue; }
            r4 = r3[14];
            r5 = r4.stages;
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            r5.network = r4;
          case 106:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[4];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.resumePickedUp;
            r4 = r3[14];
            r4 = r4.stages;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 173; continue; }
            r4 = r3[20];
            r1 = Reflect.apply(r4, r0, []);
            block = 188; continue;
          case 173:
            r4 = r3[21];
            r3 = "picked-up";
            r0 = Reflect.apply(r4, r0, [r3]);
          case 188:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22905
  function make22905(env) {
    return H.capture(function fn22905() {
      return void 0;
    }, env);
  }

  // F22906
  function make22906(env) {
    return H.capture(function fn22906() {
      return void 0;
    }, env);
  }

  // F22907
  function make22907(env) {
    return H.capture(function fn22907(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[4];
      const value2 = make31850(scope);
      global_setTimeout(value2, value);
      return void 0;
    }, env);
  }

  // F22908
  function make22908(env) {
    return H.capture(function fn22908(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = env;
            r2 = r4[2];
            r5 = r3[14];
            r0 = null;
            if (r5 === r0) { block = 188; continue; }
            r0 = void 0;
            if (r2 === r0) { block = 40; continue; }
            r1 = r3[13];
            if (!(r2 === r1)) { block = 188; continue; }
          case 40:
            r4 = arg1;
            if (r4 === r0) { block = 53; continue; }
            r5.online = r4;
          case 53:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            if (!(r4 === r0)) { block = 106; continue; }
            r4 = r3[14];
            r5 = r4.stages;
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            r5.network = r4;
          case 106:
            r4 = r3[14];
            r4 = r4.stages;
            r4 = r4.network;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[4];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.resumePickedUp;
            r4 = r3[14];
            r4 = r4.stages;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 173; continue; }
            r4 = r3[20];
            r1 = Reflect.apply(r4, r0, []);
            block = 188; continue;
          case 173:
            r4 = r3[21];
            r3 = "picked-up";
            r0 = Reflect.apply(r4, r0, [r3]);
          case 188:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22909
  function make22909(env) {
    return H.capture(function fn22909() {
      return void 0;
    }, env);
  }

  // F22910
  function make22910(env) {
    return H.capture(function fn22910() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = env.p;
      r1 = r2[13];
      r0 = r4[2];
      if (!(!(r1 === r0))) {
        r5 = r2[7];
        r3 = "active";
        if (!(!(r5 === r3))) {
          r3 = r2[25];
          r2 = {generation: null, kind: null, gapMs: null, manual: false};
          r2.generation = r0;
          r5 = r4[1];
          r2.kind = r5;
          r4 = r4[0];
          r2.gapMs = r4;
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22911
  function make22911(env) {
    return H.capture(function fn22911() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[16];
      r6 = r4.delete;
      r5 = env;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r4, [r5]);
      r4 = r4.size;
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = r3[17];
        r4 = r4.size;
        if (!(r4 > r0)) {
          r5 = r3[6];
          r2 = null;
          if (!(r5 == r2)) {
            r4 = r5.remove;
            r4 = Reflect.apply(r4, r5, []);
          }
          r3[6] = r2;
          r1 = false;
          r3[5] = r1;
          r3[10] = r0;
          r4 = r3[14];
          if (!(r4 === r2)) {
            r5 = r4.stallTimer;
            if (!(r5 === r2)) {
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r4.stallTimer;
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
            }
            r5 = r4.retryTimer;
            if (!(r5 === r2)) {
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r4.retryTimer;
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
            }
            r4.stallTimer = r2;
            r4.retryTimer = r2;
            r3[14] = r2;
            r3 = r3[20];
            r2 = void 0;
            r2 = Reflect.apply(r3, r2, []);
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22912
  function make22912(env) {
    return H.capture(function fn22912() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[17];
      r6 = r4.delete;
      r5 = env;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r4, [r5]);
      r5 = r3[16];
      r5 = r5.size;
      r0 = 0;
      if (!(r5 > r0)) {
        r4 = r4.size;
        if (!(r4 > r0)) {
          r5 = r3[6];
          r2 = null;
          if (!(r5 == r2)) {
            r4 = r5.remove;
            r4 = Reflect.apply(r4, r5, []);
          }
          r3[6] = r2;
          r1 = false;
          r3[5] = r1;
          r3[10] = r0;
          r4 = r3[14];
          if (!(r4 === r2)) {
            r5 = r4.stallTimer;
            if (!(r5 === r2)) {
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r4.stallTimer;
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
            }
            r5 = r4.retryTimer;
            if (!(r5 === r2)) {
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r4.retryTimer;
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
            }
            r4.stallTimer = r2;
            r4.retryTimer = r2;
            r3[14] = r2;
            r3 = r3[20];
            r2 = void 0;
            r2 = Reflect.apply(r3, r2, []);
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22913 · tick
  function make22913(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = null;
              r2[5] = r0;
              r0 = r2[3];
              if (r0) { block = 112; continue; }
              r1 = r2[0];
              r0 = r1.landed;
              r0 = Reflect.apply(r0, r1, []);
              if (r0) { block = 108; continue; }
              r3 = r2[4];
              r0 = r2[2];
              if (r3 >= r0) { block = 104; continue; }
              r3 = r2[4];
              r0 = 1;
              r0 = r3 + r0;
              r2[4] = r0;
              handler = 72;
              r0 = r1.retry;
              r0 = Reflect.apply(r0, r1, []);
              block = 74; continue;
            case 72:
              handler = -1;
              r0 = caught;
            case 74:
              handler = -1;
              r0 = globalThis;
              r4 = H.globalValue("setTimeout");
              r3 = r2[6];
              r1 = r2[1];
              r0 = void 0;
              r1 = Reflect.apply(r4, r0, [r3, r1]);
              r2[5] = r1;
              return r0;
            case 104:
              handler = -1;
              r0 = void 0;
              return r0;
            case 108:
              handler = -1;
              r0 = void 0;
              return r0;
            case 112:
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

  // F22914
  function make22914(env) {
    return H.capture(function fn22914() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[3] = r0;
      r3 = r2[5];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[5];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[5] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31848
  function make31848(env) {
    return H.capture(function fn31848(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36584(scope));
    }, env);
  }

  // F31849
  function make31849(env) {
    return H.capture(function fn31849(arg1) {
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

  // F31850
  function make31850(env) {
    return H.capture(function fn31850() {
      const value = env[0];
      return value(false);
    }, env);
  }

  // F36584 · ?anon_0_
  function make36584(env) {
    return H.capture(function fn36584(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 607; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 570; continue; }
              handler = 559;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 381; continue; }
              r5 = 1;
              if (r5 === r7) { block = 200; continue; }
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r7 = r1[1];
              r7[3] = r0;
              r7 = r7[1];
              r10 = void 0;
              r7 = Reflect.apply(r7, r10, []);
              if (!r7) { block = 153; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p.p;
              r9 = r8[15];
              r8 = {actions: null};
              r12 = r7[3];
              r11 = r12.map;
              r7 = make38282(r10);
              r7 = Reflect.apply(r11, r12, [r7]);
              r8.actions = r7;
              r7 = "downloads";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
            case 153:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 172:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 191:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 200:
              handler = 559;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r7 = r7[1];
              r10 = void 0;
              r7 = Reflect.apply(r7, r10, []);
              if (r7) { block = 254; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 254:
              handler = 559;
              r8 = r1[1];
              r7 = r1[2];
              r7 = r7.p.p;
              r11 = r7[0];
              r9 = r7[1];
              r9 = r9[8];
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.reconcileForegroundDownloads;
              r8 = r8[2];
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r7 = Reflect.apply(r11, r10, [r7]);
              r7 = r7.foregroundDownloadHandlers;
              r7 = Reflect.apply(r7, r10, []);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 353:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 372:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 381:
              handler = 559;
              r5 = 1;
              if (r3 === r5) { block = 550; continue; }
              if (r3 === r4) { block = 531; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = r7.p;
              r10 = H.scope(r8);
              r1[1] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r8 = void 0;
              r10[2] = r8;
              r10[3] = r8;
              r9 = make38281(r10);
              r10[1] = r9;
              r9 = Reflect.apply(r9, r8, []);
              if (r9) { block = 473; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 473:
              handler = 559;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.listPendingDownloads;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 531:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 550:
              handler = 559;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 559:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 570:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 593; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 593:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 605:
              handler = -1;
              throw r0;
            case 607:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38281 · fresh
  function make38281(env) {
    return H.capture(function fresh() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      r2 = r2.aborted;
      r0 = !r2;
      if (!(r2)) {
        r2 = env.p.p;
        r1 = r2[13];
        r2 = env.p;
        r2 = r2[0];
        r2 = r2.generation;
        r0 = r1 === r2;
      }
      if (r0) {
        r2 = env.p.p;
        r3 = r2[7];
        r2 = "active";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38282
  function make38282(env) {
    return H.capture(function fn38282(arg1) {
      return arg1.action;
    }, env);
  }

  return make1524(void 0);
};
