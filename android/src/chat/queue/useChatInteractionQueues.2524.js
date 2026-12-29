// Metro 2524 · useChatInteractionQueues
module.exports = function(H) {
  // F2525
  function make2525(env) {
    return H.capture(function module2524(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatInteractionQueues = make17262(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17262 · useChatInteractionQueues
  function make17262(env) {
    return H.capture(function useChatInteractionQueues() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = env;
      r14 = r5[2];
      r4 = r14.useState;
      r0 = void 0;
      r3 = [];
      r6 = Reflect.apply(r4, r0, [r3]);
      r4 = r6;
      r3 = H.begin(r4);
      r6 = r4;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r7 = r3;
      r1 = r7 === r0;
      r13 = void 0;
      if (!(r1)) {
        r13 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r4;
          r1 = r2;
        }
      }
      r4 = H.scope(env);
      r4[0] = r6;
      if (!(r1)) {
        H.close(r3, false);
      }
      r6 = r14.useRef;
      r3 = [];
      r12 = Reflect.apply(r6, r0, [r3]);
      r4[1] = r12;
      r6 = r14.useState;
      r3 = [];
      r3 = Reflect.apply(r6, r0, [r3]);
      r8 = r3;
      r6 = H.begin(r8);
      r3 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r3 = r6;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r2 = r9 === r0;
        r7 = void 0;
        r1 = r2;
        if (!(r2)) {
          r7 = r8;
          r1 = r2;
        }
      }
      r4[2] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r14.useRef;
      r6 = [];
      r11 = Reflect.apply(r7, r0, [r6]);
      r4[3] = r11;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[1];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.usePendingCardClock;
      r10 = Reflect.apply(r5, r0, []);
      r4[4] = r10;
      r7 = r14.useCallback;
      r6 = [];
      r6[0] = r10;
      r5 = make27719(r4);
      r9 = Reflect.apply(r7, r0, [r5, r6]);
      r4[5] = r9;
      r7 = r14.useCallback;
      r6 = [];
      r6[0] = r10;
      r5 = make27720(r4);
      r8 = Reflect.apply(r7, r0, [r5, r6]);
      r4[6] = r8;
      r7 = r14.useCallback;
      r6 = [];
      r6[0] = r9;
      r5 = make27721(r4);
      r7 = Reflect.apply(r7, r0, [r5, r6]);
      r15 = r14.useCallback;
      r6 = [];
      r6[0] = r8;
      r5 = make27722(r4);
      r5 = Reflect.apply(r15, r0, [r5, r6]);
      r4[7] = r5;
      r16 = r14.useCallback;
      r15 = [];
      r15[0] = r5;
      r15[1] = r8;
      r6 = make27723(r4);
      r6 = Reflect.apply(r16, r0, [r6, r15]);
      r15 = r14.useCallback;
      r14 = [];
      r14[0] = r9;
      r4 = make27724(r4);
      r4 = Reflect.apply(r15, r0, [r4, r14]);
      r14 = r13[0];
      r0 = null;
      if (!(!(r14 == r0))) {
        r14 = null;
      }
      r13 = r3[0];
      if (!(!(r13 == r0))) {
        r13 = null;
      }
      r3 = {pendingQuestion: null, pendingApproval: null, questionsRef: null, approvalsRef: null, pendingCardAt: null, writeApprovals: null, writeQuestions: null, setApproval: null, setPendingQuestion: null, dropQueuedQuestion: null, dropQueuedApproval: null};
      r3.pendingQuestion = r14;
      r3.pendingApproval = r13;
      r3.questionsRef = r12;
      r3.approvalsRef = r11;
      r3.pendingCardAt = r10;
      r3.writeApprovals = r9;
      r3.writeQuestions = r8;
      r3.setApproval = r7;
      r3.setPendingQuestion = r6;
      r3.dropQueuedQuestion = r5;
      r3.dropQueuedApproval = r4;
      return r3;
    }, env);
  }

  // F27719
  function make27719(env) {
    return H.capture(function fn27719(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[3];
      r4.current = r3;
      r4 = r2[2];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r2 = r2[4];
        r2.current = r0;
      }
      return r1;
    }, env);
  }

  // F27720
  function make27720(env) {
    return H.capture(function fn27720(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[1];
      r4.current = r3;
      r4 = r2[0];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r2 = r2[4];
        r2.current = r0;
      }
      return r1;
    }, env);
  }

  // F27721
  function make27721(env) {
    return H.capture(function fn27721(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = arg1;
      r2 = r3[5];
      if (!(r5)) {
        r1 = [];
      } else {
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.queueApproval;
        r3 = r3[3];
        r3 = r3.current;
        r1 = Reflect.apply(r4, r0, [r3, r5]);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F27722
  function make27722(env) {
    return H.capture(function fn27722(arg1) {
      const value = env[6];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_dropQuestion = value5.dropQuestion;
      const value6 = env[1];
      const get_current = value6.current;
      const value7 = get_dropQuestion(get_current, arg1);
      value(value7);
      return void 0;
    }, env);
  }

  // F27723
  function make27723(env) {
    return H.capture(function fn27723(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = r3[1];
      r2 = r4.current;
      r2 = r2[0];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = null;
      }
      r5 = arg1;
      r0 = void 0;
      r7 = Reflect.apply(r5, r0, [r2]);
      if (!(r7 === r2)) {
        if (!(r7 === r1)) {
          r5 = r3[6];
          r6 = env.p;
          r8 = r6[0];
          r6 = r6[1];
          r6 = r6[2];
          r6 = Reflect.apply(r8, r0, [r6]);
          r6 = r6.queueQuestion;
          r4 = r4.current;
          r4 = Reflect.apply(r6, r0, [r4, r7]);
          r4 = Reflect.apply(r5, r0, [r4]);
          return r0;
        }
        if (r2) {
          r3 = r3[7];
          r2 = r2.rpcId;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F27724
  function make27724(env) {
    return H.capture(function fn27724(arg1) {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_dropApproval = value5.dropApproval;
      const value6 = env[3];
      const get_current = value6.current;
      const value7 = get_dropApproval(get_current, arg1);
      value(value7);
      return void 0;
    }, env);
  }

  return make2525(void 0);
};
