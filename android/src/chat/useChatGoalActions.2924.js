// Metro 2924 · useChatGoalActions
module.exports = function(H) {
  // F2925
  function make2925(env) {
    return H.capture(function module2924(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatGoalActions = make18776(scope);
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

  // F18776 · useChatGoalActions
  function make18776(env) {
    return H.capture(function useChatGoalActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r13 = r6.api;
      r4[0] = r13;
      r12 = r6.sessionId;
      r4[1] = r12;
      r11 = r6.goal;
      r4[2] = r11;
      r10 = r6.refreshStats;
      r4[3] = r10;
      r9 = r6.t;
      r4[4] = r9;
      r2 = void 0;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r4[10] = r2;
      r8 = r5[3];
      r6 = r8.useState;
      r7 = Reflect.apply(r6, r2, [r2]);
      r14 = r7;
      r6 = H.begin(r14);
      r7 = r14;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r15 = r6;
      r1 = r15 === r2;
      r18 = void 0;
      if (!(r1)) {
        r18 = r7;
      }
      r4[5] = r18;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
        r15 = r6;
        r3 = r15 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r14;
          r1 = r3;
        }
      }
      r4[6] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r8.useRef;
      r0 = -1;
      r6 = Reflect.apply(r6, r2, [r0]);
      r4[7] = r6;
      r6 = r8.useRef;
      r1 = false;
      r6 = Reflect.apply(r6, r2, [r1]);
      r4[8] = r6;
      r6 = r8.useRef;
      r0 = 0;
      r17 = Reflect.apply(r6, r2, [r0]);
      r4[9] = r17;
      r7 = r8.useState;
      r6 = "";
      r6 = Reflect.apply(r7, r2, [r6]);
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r15;
          r1 = r3;
        }
      }
      r4[10] = r14;
      if (!(r1)) {
        H.close(r7, false);
      }
      r16 = r8.useEffect;
      r14 = null;
      r1 = r11 == r14;
      r7 = void 0;
      if (!(r1)) {
        r7 = r11.id;
      }
      r15 = [];
      r15[0] = r7;
      r1 = r11 == r14;
      r19 = void 0;
      if (!(r1)) {
        r19 = r11.revision;
      }
      r7 = make29676(r4);
      r15[1] = r19;
      r7 = Reflect.apply(r16, r2, [r7, r15]);
      r16 = r8.useEffect;
      r15 = [];
      r15[0] = r11;
      r15[1] = r18;
      r7 = make29677(r4);
      r7 = Reflect.apply(r16, r2, [r7, r15]);
      r7 = r11;
      if (!(r18 === r2)) {
        r14 = null;
        if (!(r18 === r14)) {
          r15 = r11;
          if (r11) {
            r16 = {};
            r21 = r16;
            r20 = r11;
            r19 = H.spread(r21, r20);
            H.own(r16, "phase", r18);
            r17 = r17.current;
            if (!(r17)) {
              r17 = r11.updatedAt;
            }
            H.own(r16, "updatedAt", r17);
            r15 = r16;
          }
          r14 = r15;
        }
        r7 = r14;
      }
      r8 = r8.useCallback;
      r4 = H.scope(r4);
      r4[0] = r2;
      r5 = r5[2];
      r14 = r5.default;
      r5 = make35452(r4);
      r5 = Reflect.apply(r14, r2, [r5]);
      r4[0] = r5;
      r5 = [];
      r5[0] = r13;
      r5[1] = r12;
      r5[2] = r11;
      r5[3] = r10;
      r5[4] = r9;
      r4 = make35453(r4);
      r5 = Reflect.apply(r8, r2, [r4, r5]);
      r4 = {shownGoal: null, goalActionError: null, handleGoalAction: null};
      r4.shownGoal = r7;
      r4.goalActionError = r6;
      r4.handleGoalAction = r5;
      return r4;
    }, env);
  }

  // F29676
  function make29676(env) {
    return H.capture(function fn29676() {
      const value = env[10];
      value("");
      return void 0;
    }, env);
  }

  // F29677
  function make29677(env) {
    return H.capture(function fn29677() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = r3[5];
            r1 = void 0;
            if (r6 === r1) { block = 107; continue; }
            r4 = r3[8];
            r5 = r4.current;
            if (r5) { block = 60; continue; }
            r5 = r3[2];
            if (!r5) { block = 60; continue; }
            r8 = r5.revision;
            r7 = r3[7];
            r7 = r7.current;
            if (!(r8 === r7)) { block = 60; continue; }
            r5 = r5.phase;
            if (!(r5 === r6)) { block = 105; continue; }
          case 60:
            r5 = r3[7];
            r0 = -1;
            r5.current = r0;
            r2 = false;
            r4.current = r2;
            r4 = r3[9];
            r0 = 0;
            r4.current = r0;
            r3 = r3[6];
            r3 = Reflect.apply(r3, r1, [r1]);
          case 105:
            return r1;
          case 107:
            return r1;
        }
      }
    }, env);
  }

  // F35452
  function make35452(env) {
    return H.capture(function fn35452(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37936(scope));
    }, env);
  }

  // F35453
  function make35453(env) {
    return H.capture(function fn35453(arg1, arg2) {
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

  // F37936 · ?anon_0_
  function make37936(env) {
    return H.capture(function fn37936(arg1, arg2) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 737; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = false;
              r20 = globalThis;
              r19 = void 0;
              r17 = "clear";
              r16 = "active";
              r15 = "resume";
              r14 = "";
              r13 = "paused";
              r12 = "pause";
              r11 = env.p;
              r10 = r11.p;
              r9 = -1;
              r8 = true;
              if (r23 === r7) { block = 703; continue; }
            case 89:
              handler = 668;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 371; continue; }
              if (r5 === r23) { block = 200; continue; }
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 168; continue; }
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[3];
              r24 = Reflect.apply(r24, r19, []);
              r23 = r23[8];
              r23.current = r8;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 168:
              handler = 668;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 191:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 200:
              handler = 668;
              r23 = r1[2];
              r24 = r1[3];
              r25 = r1[4];
              r6 = r25;
              r1[5] = r22;
              r23[1] = r25;
              r24 = r24.p;
              r24 = r24[9];
              r24.current = r22;
              r23 = r23[0];
              if (r23 === r19) { block = 303; continue; }
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[7];
              r24 = r24.current;
              r23 = r23[2];
              r23 = r23.revision;
              if (!(r24 === r23)) { block = 303; continue; }
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[7];
              r24.current = r9;
              r23 = r23[6];
              r23 = Reflect.apply(r23, r19, [r19]);
            case 303:
              handler = 668;
              r23 = r1[2];
              r26 = r1[3];
              r24 = r26.p;
              r25 = r24[10];
              r26 = r26.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r27, r19, [r26]);
              r27 = r26.errMsg;
              r26 = r23[1];
              r24 = r24[4];
              r24 = Reflect.apply(r27, r19, [r26, r24]);
              r24 = Reflect.apply(r25, r19, [r24]);
              r23 = r23[1];
              throw r23;
            case 371:
              handler = 668;
              if (r3 === r5) { block = 659; continue; }
              if (r3 === r4) { block = 640; continue; }
              r1[3] = r11;
              r23 = H.scope(null);
              r1[2] = r23;
              r28 = r1[0];
              r27 = r1[1];
              r23[0] = r19;
              r24 = r10[2];
              if (r24) { block = 437; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 437:
              handler = 668;
              r24 = r10[10];
              r24 = Reflect.apply(r24, r19, [r14]);
              r24 = r13;
              if (r28 === r12) { block = 474; continue; }
              r25 = r16;
              if (r28 === r15) { block = 471; continue; }
              r26 = void 0;
              if (!(r28 === r17)) { block = 468; continue; }
              r26 = null;
            case 468:
              handler = 668;
              r25 = r26;
            case 471:
              handler = 668;
              r24 = r25;
            case 474:
              handler = 668;
              r23[0] = r24;
              if (r24 === r19) { block = 546; continue; }
              r25 = r10[7];
              r23 = r10[2];
              r23 = r23.revision;
              r25.current = r23;
              r23 = r10[8];
              r23.current = r21;
              r25 = r10[9];
              r26 = H.globalValue("Date");
              r23 = r26.now;
              r23 = Reflect.apply(r23, r26, []);
              r25.current = r23;
              r23 = r10[6];
              r23 = Reflect.apply(r23, r19, [r24]);
            case 546:
              handler = 668;
              r1[5] = r5;
              r26 = r10[0];
              r25 = r26.goalAction;
              r33 = r10[1];
              r23 = {id: null, revision: null};
              r29 = r10[2];
              r29 = r29.id;
              r23.id = r29;
              r29 = r10[2];
              r29 = r29.revision;
              r23.revision = r29;
              r34 = r26;
              r32 = r23;
              r31 = r28;
              r30 = r27;
              r24 = Reflect.apply(r25, r34, [r33, r32, r31, r30]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 640:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 659:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 668:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 694; continue; }
              r1[6] = r5;
              block = 89; continue;
            case 694:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 703:
              handler = -1;
              if (r3 === r5) { block = 735; continue; }
              if (r3 === r4) { block = 723; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 723:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 735:
              handler = -1;
              throw r0;
            case 737:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make2925(void 0);
};
