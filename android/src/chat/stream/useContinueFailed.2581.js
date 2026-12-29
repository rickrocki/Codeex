// Metro 2581 · useContinueFailed
module.exports = function(H) {
  // F2582
  function make2582(env) {
    return H.capture(function module2581(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useContinueFailed = make17527(scope);
      exports.useTakeoverAnswers = make17528(scope);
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
      return void 0;
    }, env);
  }

  // F17527 · useContinueFailed
  function make17527(env) {
    return H.capture(function useContinueFailed(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_subagentParentId = arg1.subagentParentId;
      scope[2] = get_subagentParentId;
      const get_sendingRef = arg1.sendingRef;
      scope[3] = get_sendingRef;
      const get_setSending = arg1.setSending;
      scope[4] = get_setSending;
      const get_setError = arg1.setError;
      scope[5] = get_setError;
      const value = env[3];
      const get_useCallback = value.useCallback;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make27912(scope);
      const value4 = get_default(value3);
      const value5 = [];
      value5[0] = get_api;
      value5[1] = get_sessionId;
      value5[2] = get_subagentParentId;
      value5[3] = get_sendingRef;
      value5[4] = get_setError;
      value5[5] = get_setSending;
      return get_useCallback(value4, value5);
    }, env);
  }

  // F17528 · useTakeoverAnswers
  function make17528(env) {
    return H.capture(function useTakeoverAnswers(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_pendingApproval = arg1.pendingApproval;
      scope[2] = get_pendingApproval;
      const get_pendingQuestion = arg1.pendingQuestion;
      scope[3] = get_pendingQuestion;
      const get_isOffline = arg1.isOffline;
      scope[4] = get_isOffline;
      const get_dropQueuedApproval = arg1.dropQueuedApproval;
      scope[5] = get_dropQueuedApproval;
      const get_dropQueuedQuestion = arg1.dropQueuedQuestion;
      scope[6] = get_dropQueuedQuestion;
      const get_setError = arg1.setError;
      scope[7] = get_setError;
      const get_resolvePending = arg1.resolvePending;
      scope[8] = get_resolvePending;
      const get_showQuestionReply = arg1.showQuestionReply;
      scope[9] = get_showQuestionReply;
      const get_dropQuestionReply = arg1.dropQuestionReply;
      scope[10] = get_dropQuestionReply;
      const value = env[3];
      const get_useCallback = value.useCallback;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make34538(scope2);
      const value4 = get_default(value3);
      scope2[0] = value4;
      const value5 = [];
      value5[0] = get_api;
      value5[1] = get_dropQueuedApproval;
      value5[2] = get_isOffline;
      value5[3] = get_pendingApproval;
      value5[4] = get_resolvePending;
      value5[5] = get_sessionId;
      value5[6] = get_setError;
      const value6 = make34539(scope2);
      const value7 = get_useCallback(value6, value5);
      const get_useCallback2 = value.useCallback;
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value2.default;
      const value8 = make34540(scope3);
      const value9 = get_default2(value8);
      scope3[0] = value9;
      const value10 = [];
      value10[0] = get_api;
      value10[1] = get_dropQueuedQuestion;
      value10[2] = get_dropQuestionReply;
      value10[3] = get_isOffline;
      value10[4] = get_pendingQuestion;
      value10[5] = get_resolvePending;
      value10[6] = get_setError;
      value10[7] = get_showQuestionReply;
      const value11 = make34541(scope3);
      const value12 = get_useCallback2(value11, value10);
      const value13 = {answerApproval: null, answerQuestion: null};
      value13.answerApproval = value7;
      value13.answerQuestion = value12;
      return value13;
    }, env);
  }

  // F27912
  function make27912(env) {
    return H.capture(function fn27912() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34537(scope));
    }, env);
  }

  // F34537 · ?anon_0_
  function make34537(env) {
    return H.capture(function fn34537() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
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
              if (r0 === r4) { block = 1290; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r26 = r2;
              r7 = 3;
              r5 = 1;
              r25 = 0;
              r24 = void 0;
              r23 = "chat.continue.unavailable";
              r22 = false;
              r21 = true;
              r20 = "";
              r19 = globalThis;
              r18 = 36;
              r17 = 10;
              r16 = "-";
              r15 = "mobile-continue-";
              r14 = "queue";
              r13 = env.p;
              r12 = "chat.continue.unsupported";
              r11 = "continuation-unavailable";
              r10 = "bad-request";
              r9 = "continuation-unsupported";
              r8 = "common.retryQueued";
              if (r26 === r7) { block = 1256; continue; }
            case 109:
              handler = 1208;
              r2 = r4;
              r1[5] = r4;
              r26 = r1[4];
              if (r25 === r26) { block = 832; continue; }
              if (r5 === r26) { block = 796; continue; }
              if (r4 === r26) { block = 280; continue; }
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 225; continue; }
              r26 = r1[1];
              r26 = r26.p;
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r27.reportRetryResult;
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r26, r24, [r8]);
              r26 = Reflect.apply(r27, r24, [r21, r26]);
              r1[3] = r5;
              block = 750; continue;
            case 225:
              handler = 1208;
              r1[3] = r25;
              r26 = r1[1];
              r27 = r26[3];
              r27.current = r22;
              r26 = r26[4];
              r26 = Reflect.apply(r26, r24, [r22]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 271:
              handler = 1208;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 280:
              handler = 1208;
              r26 = r1[0];
              r27 = r1[1];
              r28 = r1[2];
              r6 = r28;
              r1[3] = r5;
              r26[1] = r28;
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[5];
              r27 = Reflect.apply(r28, r24, [r27]);
              r28 = r27.errorCode;
              r27 = r26[1];
              r27 = Reflect.apply(r28, r24, [r27]);
              r26[0] = r27;
              r26 = r26[0];
              if (r26 === r9) { block = 497; continue; }
              r28 = r1[0];
              r26 = r28[0];
              if (r26 === r10) { block = 497; continue; }
              r26 = r28[0];
              if (r26 === r11) { block = 451; continue; }
              r26 = r1[1];
              r27 = r26[5];
              r26 = r26.p;
              r30 = r26[0];
              r29 = r26[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r24, [r29]);
              r29 = r29.errMsg;
              r28 = r28[1];
              r30 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r30, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r29, r24, [r28, r26]);
              r26 = Reflect.apply(r27, r24, [r26]);
              block = 541; continue;
            case 451:
              handler = 1208;
              r26 = r1[1];
              r27 = r26[5];
              r26 = r26.p;
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r26, r24, [r23]);
              r26 = Reflect.apply(r27, r24, [r26]);
              block = 541; continue;
            case 497:
              handler = 1208;
              r26 = r1[1];
              r27 = r26[5];
              r26 = r26.p;
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r26, r24, [r12]);
              r26 = Reflect.apply(r27, r24, [r26]);
            case 541:
              handler = 1208;
              r26 = r1[0];
              r27 = r1[1];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r27.reportRetryResult;
              r26 = r26[0];
              if (r26 === r9) { block = 709; continue; }
              r28 = r1[0];
              r26 = r28[0];
              if (r26 === r10) { block = 709; continue; }
              r26 = r28[0];
              if (r26 === r11) { block = 672; continue; }
              r26 = r1[1];
              r26 = r26.p;
              r30 = r26[0];
              r29 = r26[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r24, [r29]);
              r29 = r29.errMsg;
              r28 = r28[1];
              r30 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r30, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r29, r24, [r28, r26]);
              block = 707; continue;
            case 672:
              handler = 1208;
              r28 = r1[1];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[3];
              r28 = Reflect.apply(r29, r24, [r28]);
              r28 = r28.t;
              r26 = Reflect.apply(r28, r24, [r23]);
            case 707:
              handler = 1208;
              block = 744; continue;
            case 709:
              handler = 1208;
              r28 = r1[1];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[3];
              r28 = Reflect.apply(r29, r24, [r28]);
              r28 = r28.t;
              r26 = Reflect.apply(r28, r24, [r12]);
            case 744:
              handler = 1208;
              r26 = Reflect.apply(r27, r24, [r22, r26]);
            case 750:
              handler = 1208;
              r1[3] = r25;
              r26 = r1[1];
              r27 = r26[3];
              r27.current = r22;
              r26 = r26[4];
              r26 = Reflect.apply(r26, r24, [r22]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 796:
              handler = 1208;
              r27 = r1[1];
              r26 = r1[2];
              r6 = r26;
              r1[3] = r25;
              r28 = r27[3];
              r28.current = r22;
              r27 = r27[4];
              r27 = Reflect.apply(r27, r24, [r22]);
              throw r26;
            case 832:
              handler = 1208;
              if (r3 === r5) { block = 1199; continue; }
              if (r3 === r4) { block = 1180; continue; }
              r1[1] = r13;
              r26 = H.scope(null);
              r1[0] = r26;
              r26[0] = r24;
              r26 = r13[3];
              r26 = r26.current;
              if (r26) { block = 1161; continue; }
              r26 = r13[2];
              if (r26) { block = 1046; continue; }
              r26 = r13[3];
              r26.current = r21;
              r26 = r13[4];
              r26 = Reflect.apply(r26, r24, [r21]);
              r26 = r13[5];
              r26 = Reflect.apply(r26, r24, [r20]);
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r28 = Reflect.apply(r26, r27, []);
              r27 = H.globalValue("Math");
              r26 = r27.random;
              r27 = Reflect.apply(r26, r27, []);
              r26 = r27.toString;
              r27 = Reflect.apply(r26, r27, [r18]);
              r26 = r27.slice;
              r27 = Reflect.apply(r26, r27, [r4, r17]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r32 = Reflect.apply(r26, r15, [r28, r16, r27]);
              r1[3] = r4;
              r29 = r13[0];
              r28 = r29.sendContent;
              r34 = r13[1];
              r33 = [];
              r35 = r29;
              r31 = r14;
              r27 = Reflect.apply(r28, r35, [r34, r33, r32, r31]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1046:
              handler = 1208;
              r28 = r13[5];
              r26 = r13.p;
              r29 = r26[0];
              r27 = r26[1];
              r27 = r27[3];
              r27 = Reflect.apply(r29, r24, [r27]);
              r27 = r27.t;
              r27 = Reflect.apply(r27, r24, [r23]);
              r27 = Reflect.apply(r28, r24, [r27]);
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r27.reportRetryResult;
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r24, [r26]);
              r26 = r26.t;
              r26 = Reflect.apply(r26, r24, [r23]);
              r26 = Reflect.apply(r27, r24, [r22, r26]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1161:
              handler = 1208;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1180:
              handler = 1208;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1199:
              handler = 1208;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1208:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[2] = r26;
              r26 = r1[3];
              if (r25 === r26) { block = 1247; continue; }
              if (r5 === r26) { block = 1238; continue; }
              r1[4] = r4;
              block = 109; continue;
            case 1238:
              handler = -1;
              r1[4] = r5;
              block = 109; continue;
            case 1247:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1256:
              handler = -1;
              if (r3 === r5) { block = 1288; continue; }
              if (r3 === r4) { block = 1276; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1276:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1288:
              handler = -1;
              throw r0;
            case 1290:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34538
  function make34538(env) {
    return H.capture(function fn34538(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37665(scope));
    }, env);
  }

  // F34539
  function make34539(env) {
    return H.capture(function fn34539(arg1, arg2) {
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

  // F34540
  function make34540(env) {
    return H.capture(function fn34540(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37666(scope));
    }, env);
  }

  // F34541
  function make34541(env) {
    return H.capture(function fn34541(arg1) {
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

  // F37665 · ?anon_0_
  function make37665(env) {
    return H.capture(function fn37665(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 840; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = "chat.tail.offlineDevice";
              r13 = null;
              r12 = env.p;
              r11 = r12.p;
              r10 = "chat.takeover.gone";
              r9 = "not-pending";
              r8 = "timeout";
              if (r17 === r7) { block = 806; continue; }
            case 73:
              handler = 771;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 528; continue; }
              if (r5 === r17) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 182; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r17 = r17.p;
              r19 = r17[5];
              r18 = r18[0];
              r18 = r18.approvalId;
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 159; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 159:
              handler = 771;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 182:
              handler = 771;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 205:
              handler = 771;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 214:
              handler = 771;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r16;
              r17[1] = r19;
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.errorCode;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
              if (r17 === r8) { block = 453; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.errorCode;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
              if (r17 === r9) { block = 338; continue; }
              r17 = r1[2];
              r17 = r17[1];
              throw r17;
            case 338:
              handler = 771;
              r19 = r1[2];
              r18 = r1[3];
              r17 = r18.p;
              r20 = r17[5];
              r19 = r19[0];
              r19 = r19.approvalId;
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r17[7];
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.t;
              r18 = Reflect.apply(r18, r15, [r10]);
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 434; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 434:
              handler = 771;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 453:
              handler = 771;
              r18 = r1[2];
              r17 = r1[3];
              r17 = r17.p;
              r19 = r17[5];
              r18 = r18[0];
              r18 = r18.approvalId;
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 509; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 509:
              handler = 771;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 528:
              handler = 771;
              if (r3 === r5) { block = 762; continue; }
              if (r3 === r4) { block = 743; continue; }
              r1[3] = r12;
              r18 = H.scope(null);
              r1[2] = r18;
              r23 = r1[0];
              r22 = r1[1];
              r17 = r11[2];
              r18[0] = r17;
              if (r17) { block = 594; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 594:
              handler = 771;
              r19 = r11[4];
              r20 = r19 == r13;
              r18 = void 0;
              if (r20) { block = 611; continue; }
              r18 = Reflect.apply(r19, r15, []);
            case 611:
              handler = 771;
              if (r18) { block = 684; continue; }
              r1[5] = r5;
              r21 = r11[0];
              r20 = r21.respondApproval;
              r28 = r11[1];
              r27 = r17.rpcId;
              r26 = r17.approvalId;
              r29 = r21;
              r25 = r23;
              r24 = r22;
              r18 = Reflect.apply(r20, r29, [r28, r27, r26, r25, r24]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 684:
              handler = 771;
              r18 = r11[7];
              r17 = r12.p.p;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r19, r15, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r17, r15, [r14]);
              r17 = Reflect.apply(r18, r15, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 743:
              handler = 771;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 762:
              handler = 771;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 771:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 797; continue; }
              r1[6] = r5;
              block = 73; continue;
            case 797:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 806:
              handler = -1;
              if (r3 === r5) { block = 838; continue; }
              if (r3 === r4) { block = 826; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 826:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 838:
              handler = -1;
              throw r0;
            case 840:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37666 · ?anon_0_
  function make37666(env) {
    return H.capture(function fn37666(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 939; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = "chat.tail.offlineDevice";
              r13 = null;
              r12 = env.p;
              r11 = r12.p;
              r10 = "chat.takeover.gone";
              r9 = "not-pending";
              r8 = "timeout";
              if (r17 === r7) { block = 905; continue; }
            case 73:
              handler = 870;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 581; continue; }
              if (r5 === r17) { block = 215; continue; }
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 183; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r19 = r17[6];
              r18 = r17[3];
              r18 = r18.rpcId;
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 160; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[3];
              r17 = r17.sessionId;
              r17 = Reflect.apply(r18, r15, [r17]);
            case 160:
              handler = 870;
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 183:
              handler = 870;
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 206:
              handler = 870;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 215:
              handler = 870;
              r17 = r1[1];
              r18 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r16;
              r17[1] = r19;
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.errorCode;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
              if (r17 === r8) { block = 505; continue; }
              r17 = r1[1];
              r17 = r17[0];
              if (!r17) { block = 331; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r18 = r17[10];
              if (r18 == r13) { block = 331; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[3];
              r17 = r17.rpcId;
              r17 = Reflect.apply(r18, r15, [r17]);
            case 331:
              handler = 870;
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.errorCode;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
              if (r17 === r9) { block = 389; continue; }
              r17 = r1[1];
              r17 = r17[1];
              throw r17;
            case 389:
              handler = 870;
              r18 = r1[2];
              r17 = r18.p;
              r20 = r17[6];
              r19 = r17[3];
              r19 = r19.rpcId;
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r17[7];
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.t;
              r18 = Reflect.apply(r18, r15, [r10]);
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 486; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[3];
              r17 = r17.sessionId;
              r17 = Reflect.apply(r18, r15, [r17]);
            case 486:
              handler = 870;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 505:
              handler = 870;
              r17 = r1[2];
              r17 = r17.p;
              r19 = r17[6];
              r18 = r17[3];
              r18 = r18.rpcId;
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r17[8];
              if (r18 == r13) { block = 562; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[3];
              r17 = r17.sessionId;
              r17 = Reflect.apply(r18, r15, [r17]);
            case 562:
              handler = 870;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 581:
              handler = 870;
              if (r3 === r5) { block = 861; continue; }
              if (r3 === r4) { block = 842; continue; }
              r1[2] = r12;
              r19 = H.scope(null);
              r1[1] = r19;
              r21 = r1[0];
              r19[0] = r15;
              r17 = r11[3];
              if (r17) { block = 643; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 643:
              handler = 870;
              r18 = r11[4];
              r20 = r18 == r13;
              r17 = void 0;
              if (r20) { block = 660; continue; }
              r17 = Reflect.apply(r18, r15, []);
            case 660:
              handler = 870;
              if (r17) { block = 783; continue; }
              r17 = r11[3];
              r20 = r17.questions;
              r18 = r20.some;
              r17 = make38665(r15);
              r17 = Reflect.apply(r18, r20, [r17]);
              r18 = !r17;
              r19[0] = r18;
              if (r17) { block = 716; continue; }
              r18 = r11[9];
              if (r18 == r13) { block = 716; continue; }
              r17 = r11[3];
              r17 = Reflect.apply(r18, r15, [r17, r21]);
            case 716:
              handler = 870;
              r1[4] = r5;
              r20 = r11[0];
              r19 = r20.respondQuestion;
              r17 = r11[3];
              r18 = r17.sessionId;
              r17 = r11[3];
              r17 = r17.rpcId;
              r18 = Reflect.apply(r19, r20, [r18, r17, r21]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 783:
              handler = 870;
              r18 = r11[7];
              r17 = r12.p.p;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r19, r15, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r17, r15, [r14]);
              r17 = Reflect.apply(r18, r15, [r17]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 842:
              handler = 870;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 861:
              handler = 870;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 870:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 896; continue; }
              r1[5] = r5;
              block = 73; continue;
            case 896:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 905:
              handler = -1;
              if (r3 === r5) { block = 937; continue; }
              if (r3 === r4) { block = 925; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 925:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 937:
              handler = -1;
              throw r0;
            case 939:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38665
  function make38665(env) {
    return H.capture(function fn38665(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = void 0;
      r2 = H.pilot.codeexOmitLocalReply;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2582(void 0);
};
