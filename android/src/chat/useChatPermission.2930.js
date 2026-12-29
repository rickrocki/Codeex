// Metro 2930 · useChatPermission
module.exports = function(H) {
  // F2931
  function make2931(env) {
    return H.capture(function module2930(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatPermission = make18795(scope);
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
      return void 0;
    }, env);
  }

  // F18795 · useChatPermission
  function make18795(env) {
    return H.capture(function useChatPermission(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r3 = H.scope(env);
      r8 = arg1;
      r15 = r8.api;
      r3[0] = r15;
      r14 = r8.sessionId;
      r3[1] = r14;
      r7 = r8.title;
      r3[2] = r7;
      r19 = r8.forwardedKey;
      r3[3] = r19;
      r5 = r8.hostedPlanMode;
      r18 = r8.refreshStats;
      r3[4] = r18;
      r11 = r8.chatReady;
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = true;
      }
      r4 = env;
      r17 = r8.t;
      r3[5] = r17;
      r3[6] = r1;
      r3[7] = r1;
      r3[8] = r1;
      r3[9] = r1;
      r3[10] = r1;
      r3[11] = r1;
      r13 = r4[3];
      r6 = H.pilot.codeexPermissionSource;
      r6 = Reflect.apply(r6, r1, [r13, r8]);
      r9 = r13.useState;
      r8 = "";
      r10 = Reflect.apply(r9, r1, [r8]);
      r16 = r10;
      r9 = H.begin(r16);
      r10 = r16;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r10 = r9;
      r0 = r10 === r1;
      r10 = void 0;
      if (!(r0)) {
        r10 = r12;
      }
      r12 = void 0;
      if (!(r0)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r20 = r9;
        r2 = r20 === r1;
        r12 = void 0;
        r0 = r2;
        if (!(r2)) {
          r12 = r16;
          r0 = r2;
        }
      }
      r3[6] = r12;
      if (!(r0)) {
        H.close(r9, false);
      }
      r12 = r4[0];
      r9 = r4[1];
      r9 = r9[4];
      r9 = Reflect.apply(r12, r1, [r9]);
      r9 = r9.useSessionAlarm;
      r12 = Reflect.apply(r9, r1, [r15, r14, r11]);
      r11 = r13.useCallback;
      r9 = [];
      r9[0] = r14;
      r9[1] = r7;
      r7 = make29711(r3);
      r11 = Reflect.apply(r11, r1, [r7, r9]);
      r9 = r13.default;
      r7 = r9.useRef;
      r7 = Reflect.apply(r7, r9, [r8]);
      r3[7] = r7;
      r7 = r13.useState;
      r8 = Reflect.apply(r7, r1, [r8]);
      r16 = r8;
      r7 = H.begin(r16);
      r8 = r16;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r9 = r7;
      r0 = r9 === r1;
      r9 = void 0;
      if (!(r0)) {
        r9 = r8;
      }
      r3[8] = r9;
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r20 = r7;
        r2 = r20 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r16;
          r0 = r2;
        }
      }
      r3[9] = r8;
      if (!(r0)) {
        H.close(r7, false);
      }
      r8 = r13.useState;
      r7 = make29712(r3);
      r7 = Reflect.apply(r8, r1, [r7]);
      r20 = r7;
      r8 = H.begin(r20);
      r7 = r20;
      step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
      r7 = r8;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r16;
      }
      r16 = void 0;
      if (!(r0)) {
        step = H.next(r8); if (step) { r20 = step.value; } else { r8 = r20 = void 0; };
        r21 = r8;
        r2 = r21 === r1;
        r16 = void 0;
        r0 = r2;
        if (!(r2)) {
          r16 = r20;
          r0 = r2;
        }
      }
      r3[10] = r16;
      if (!(r0)) {
        H.close(r8, false);
      }
      r20 = r13.useEffect;
      r16 = [];
      r16[0] = r14;
      r8 = make29713(r3);
      r8 = Reflect.apply(r20, r1, [r8, r16]);
      r8 = r6;
      if (r7) {
        r0 = null;
        r16 = r6;
        if (!(!(r6 == r0))) {
          r16 = {};
        }
        r6 = {};
        r24 = r6;
        r23 = r16;
        r16 = H.spread(r24, r23);
        H.own(r6, "currentValue", r7);
        r8 = r6;
      }
      r16 = r13.useCallback;
      r6 = H.scope(r3);
      r6[0] = r1;
      r4 = r4[2];
      r20 = r4.default;
      r7 = make35484(r6);
      r7 = Reflect.apply(r20, r1, [r7]);
      r6[0] = r7;
      r7 = [];
      r7[0] = r15;
      r7[1] = r19;
      r7[2] = r18;
      r7[3] = r9;
      r7[4] = r14;
      r7[5] = r17;
      r6 = make35485(r6);
      r7 = Reflect.apply(r16, r1, [r6, r7]);
      r3[11] = r7;
      r17 = r13.useCallback;
      r16 = [];
      r16[0] = r7;
      r6 = make29714(r3);
      r6 = Reflect.apply(r17, r1, [r6, r16]);
      r13 = r13.useCallback;
      r4 = r4.default;
      r3 = make29715(r3);
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = [];
      r3[0] = r15;
      r3[1] = r14;
      r4 = Reflect.apply(r13, r1, [r4, r3]);
      r3 = {alarmCount: null, openSessionTasks: null, permissionError: null, permissionPending: null, permission: null, changePermission: null, retryPermission: null, planMode: null, exitPlanMode: null};
      r12 = r12.count;
      r3.alarmCount = r12;
      r3.openSessionTasks = r11;
      r3.permissionError = r10;
      r3.permissionPending = r9;
      r3.permission = r8;
      r3.changePermission = r7;
      r3.retryPermission = r6;
      r3.planMode = r5;
      r3.exitPlanMode = r4;
      return r3;
    }, env);
  }

  // F29711
  function make29711(env) {
    return H.capture(function fn29711() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_openTimers = value4.openTimers;
      const value5 = {sessionId: null, sessionTitle: null};
      const value6 = env[1];
      value5.sessionId = value6;
      const value7 = env[2];
      value5.sessionTitle = value7;
      get_openTimers(value5);
      return void 0;
    }, env);
  }

  // F29712
  function make29712(env) {
    return H.capture(function fn29712() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[1];
      r3 = "";
      r1 = r3;
      if (!(r4)) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[6];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.peekPendingNewSessionPermission;
        r4 = r2[0];
        r4 = r4.session;
        r2 = r2[3];
        if (!(r2)) {
          r2 = r3;
        }
        r2 = Reflect.apply(r5, r0, [r4, r2]);
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F29713
  function make29713(env) {
    return H.capture(function fn29713() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = r1[10];
        r1 = "";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29714
  function make29714(env) {
    return H.capture(function fn29714() {
      const value = env[11];
      const value2 = env[7];
      const get_current = value2.current;
      value(get_current);
      return void 0;
    }, env);
  }

  // F29715
  function make29715(env) {
    return H.capture(function fn29715() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make35486(scope));
    }, env);
  }

  // F35484
  function make35484(env) {
    return H.capture(function fn35484(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37944(scope));
    }, env);
  }

  // F35485
  function make35485(env) {
    return H.capture(function fn35485(arg1) {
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

  // F35486 · ?anon_0_
  function make35486(env) {
    return H.capture(function fn35486() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 257; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 220; continue; }
              handler = 209;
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
              handler = 209;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 209;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 209;
              r5 = 1;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = env.p;
              r10 = r7[0];
              r9 = r10.send;
              r8 = r7[1];
              r7 = "/plan off";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 181:
              handler = 209;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 200:
              handler = 209;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 209:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 220:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 243; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 243:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 255:
              handler = -1;
              throw r0;
            case 257:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F37944 · ?anon_0_
  function make37944(env) {
    return H.capture(function fn37944(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 696; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = "";
              r10 = globalThis;
              r9 = "/permission ";
              r8 = env.p;
              if (r14 === r7) { block = 662; continue; }
            case 61:
              handler = 614;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[5];
              if (r13 === r14) { block = 333; continue; }
              if (r5 === r14) { block = 303; continue; }
              if (r4 === r14) { block = 172; continue; }
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 123; continue; }
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[4];
              r14 = Reflect.apply(r14, r12, []);
              r1[4] = r5;
              block = 263; continue;
            case 123:
              handler = 614;
              r1[4] = r13;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r12, [r11]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 163:
              handler = 614;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 172:
              handler = 614;
              r16 = r1[1];
              r17 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r5;
              r16[1] = r14;
              r14 = r17.p;
              r18 = r14[7];
              r15 = r16[0];
              r18.current = r15;
              r15 = r14[6];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[7];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.errMsg;
              r16 = r16[1];
              r14 = r14[5];
              r14 = Reflect.apply(r17, r12, [r16, r14]);
              r14 = Reflect.apply(r15, r12, [r14]);
            case 263:
              handler = 614;
              r1[4] = r13;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r12, [r11]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 303:
              handler = 614;
              r15 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r13;
              r15 = r15.p;
              r15 = r15[9];
              r15 = Reflect.apply(r15, r12, [r11]);
              throw r14;
            case 333:
              handler = 614;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 586; continue; }
              r1[2] = r8;
              r14 = H.scope(null);
              r1[1] = r14;
              r18 = r1[0];
              r14[0] = r18;
              if (!r18) { block = 567; continue; }
              r14 = r8.p;
              r15 = r14[8];
              if (r15) { block = 567; continue; }
              r17 = r14[1];
              if (r17) { block = 486; continue; }
              r15 = r8.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r12, [r15]);
              r19 = r15.setPendingNewSessionPermission;
              r15 = r14[0];
              r16 = r15.session;
              r15 = r14[3];
              if (r15) { block = 442; continue; }
              r15 = r11;
            case 442:
              handler = 614;
              r15 = Reflect.apply(r19, r12, [r16, r15, r18]);
              r15 = r14[10];
              r15 = Reflect.apply(r15, r12, [r18]);
              r15 = r14[6];
              r15 = Reflect.apply(r15, r12, [r11]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 486:
              handler = 614;
              r15 = r14[9];
              r15 = Reflect.apply(r15, r12, [r18]);
              r15 = r14[6];
              r15 = Reflect.apply(r15, r12, [r11]);
              r1[4] = r4;
              r16 = r14[0];
              r15 = r16.send;
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r9, [r18]);
              r15 = Reflect.apply(r15, r16, [r17, r14]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 567:
              handler = 614;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 586:
              handler = 614;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 605:
              handler = 614;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 614:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 653; continue; }
              if (r5 === r14) { block = 644; continue; }
              r1[5] = r4;
              block = 61; continue;
            case 644:
              handler = -1;
              r1[5] = r5;
              block = 61; continue;
            case 653:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 662:
              handler = -1;
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 682; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 682:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 694:
              handler = -1;
              throw r0;
            case 696:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  return make2931(void 0);
};
