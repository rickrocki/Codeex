// Metro 1814 · attentionVisibleByDefault
module.exports = function(H) {
  // F1815
  function make1815(env) {
    return H.capture(function module1814(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attentionVisibleByDefault = make12649(void 0);
      exports.buildAttentionSessions = make12650(scope);
      return void 0;
    }, env);
  }

  // F12649 · attentionVisibleByDefault
  function make12649(env) {
    return H.capture(function attentionVisibleByDefault(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.pinned;
      if (!(r3)) {
        r0 = true;
        return r0;
      }
      r4 = r2.status;
      r3 = "pending";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2.status;
        r2 = "error";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12650 · buildAttentionSessions
  function make12650(env) {
    return H.capture(function buildAttentionSessions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r26 = env;
              r0 = H.scope(env);
              r25 = arg2;
              r24 = arg3;
              r0[0] = r24;
              r23 = arguments[3];
              r22 = void 0;
              if (!(r23 === r22)) { block = 42; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r23 = Reflect.apply(r1, r2, []);
            case 42:
              handler = -1;
              r1 = arg1;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r0[1] = r22;
              r2 = [];
              r15 = globalThis;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r39 = r4;
              r3 = Reflect.construct(r3, []);
              r14 = H.isObject(r3) ? r3 : r4;
              r13 = r1;
              r3 = H.begin(r13);
              r12 = true;
              r11 = "pending";
              r10 = ":";
              r9 = "";
              r8 = "default";
              r7 = "scheduled";
              r5 = "completed";
              r4 = "running";
              r1 = "error";
            case 128:
              handler = -1;
              r27 = r13;
              step = H.next(r3); if (step) { r27 = step.value; } else { r3 = r27 = void 0; };
              r28 = r3;
              if (r28 === r22) { block = 616; continue; }
              handler = 609;
              r21 = r27;
              r29 = r27.sessions;
              r27 = r29;
              r28 = H.begin(r27);
            case 160:
              handler = 609;
              r29 = r27;
              step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
              r30 = r28;
              if (r30 === r22) { block = 604; continue; }
              handler = 597;
              r20 = r29;
              r29 = r21;
              r29 = r29.deviceId;
              if (!r29) { block = 221; continue; }
              if (!r25) { block = 221; continue; }
              r29 = r21;
              r29 = r29.deviceId;
              r29 = Reflect.apply(r25, r22, [r29]);
              if (r29) { block = 221; continue; }
              handler = 609;
              r29 = r28;
              H.close(r29, false);
              block = 604; continue;
            case 221:
              handler = 597;
              r29 = r20;
              r29 = r29.deviceId;
              if (r29) { block = 240; continue; }
              r30 = r21;
              r29 = r30.deviceId;
            case 240:
              handler = 597;
              r19 = r29;
              if (!r25) { block = 259; continue; }
              r29 = r19;
              r29 = Reflect.apply(r25, r22, [r29]);
              if (r29) { block = 259; continue; }
              block = 160; continue;
            case 259:
              handler = 597;
              r29 = r20;
              r30 = r29.lastTurnError;
              r29 = r1;
              if (r30) { block = 347; continue; }
              r30 = r20;
              r31 = r30.pendingInteraction;
              r30 = r11;
              if (r31) { block = 344; continue; }
              r31 = r20;
              r32 = r31.running;
              r31 = r4;
              if (r32) { block = 341; continue; }
              r32 = r20;
              r33 = r32.completed;
              r32 = r5;
              if (r33) { block = 338; continue; }
              r33 = r20;
              r34 = r33.scheduled;
              r33 = null;
              if (!r34) { block = 335; continue; }
              r33 = r7;
            case 335:
              handler = 597;
              r32 = r33;
            case 338:
              handler = 597;
              r31 = r32;
            case 341:
              handler = 597;
              r30 = r31;
            case 344:
              handler = 597;
              r29 = r30;
            case 347:
              handler = 597;
              r18 = r29;
              if (r29) { block = 358; continue; }
              block = 160; continue;
            case 358:
              handler = 597;
              r29 = r20;
              r31 = r29.deviceId;
              if (r31) { block = 372; continue; }
              r31 = r8;
            case 372:
              handler = 597;
              r29 = r20;
              r30 = r29.sessionId;
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r30 = Reflect.apply(r29, r9, [r31, r10, r30]);
              r17 = r30;
              r29 = r14.has;
              r29 = Reflect.apply(r29, r14, [r30]);
              if (r29) { block = 592; continue; }
              r30 = r14.add;
              r29 = r17;
              r29 = Reflect.apply(r30, r14, [r29]);
              r29 = r18;
              r31 = void 0;
              if (!(r29 === r11)) { block = 480; continue; }
              r30 = r26[0];
              r29 = r26[1];
              r29 = r29[0];
              r29 = Reflect.apply(r30, r22, [r29]);
              r32 = r29.waitedMsFor;
              r37 = r19;
              r36 = r20;
              r39 = void 0;
              r38 = r24;
              r35 = r23;
              r31 = Reflect.apply(r32, r39, [r38, r37, r36, r35]);
            case 480:
              handler = 597;
              r16 = r31;
              r30 = r2.push;
              r29 = {session: null, workspace: null, workspaceKey: null, status: null, pinned: null};
              r32 = r20;
              r29.session = r32;
              r33 = r21;
              r34 = r33.name;
              r29.workspace = r34;
              r33 = r33.nameKey;
              r29.workspaceKey = r33;
              r33 = r18;
              r29.status = r33;
              r32 = r32.pinned;
              r32 = r32 === r12;
              r29.pinned = r32;
              if (!(r31 === r22)) { block = 556; continue; }
              r31 = {};
              block = 572; continue;
            case 556:
              handler = 597;
              r32 = {waitedMs: null};
              r33 = r16;
              r32.waitedMs = r33;
              r31 = r32;
            case 572:
              handler = 597;
              r38 = r29;
              r37 = r31;
              r31 = H.spread(r38, r37);
              r29 = Reflect.apply(r30, r2, [r29]);
              block = 160; continue;
            case 592:
              handler = 597;
              block = 160; continue;
            case 597:
              handler = 609;
              r27 = caught;
              H.close(r28, true);
              throw r27;
            case 604:
              handler = 609;
              block = 128; continue;
            case 609:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 616:
              handler = -1;
              r1 = {pending: 0, error: 1, running: 2, completed: 3, scheduled: 4};
              r0[1] = r1;
              r1 = r2.sort;
              r0 = make23846(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F23846
  function make23846(env) {
    return H.capture(function fn23846(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = arg1;
      r1 = arg2;
      r5 = r2.status;
      r4 = r1.status;
      if (!(!(r5 === r4))) {
        r5 = r2.status;
        r4 = "pending";
        if (!(r5 === r4)) {
          r4 = r1.session;
          r5 = r4.updatedAt;
          r4 = r2.session;
          r4 = r4.updatedAt;
          r4 = r5 - r4;
          return r4;
        }
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r5 = r4[0];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r9 = r5.waitStartOf;
        r8 = r3[0];
        r5 = r2.session;
        r7 = r5.deviceId;
        r5 = r2.session;
        r5 = Reflect.apply(r9, r0, [r8, r7, r5]);
        r4 = r4[0];
        r4 = Reflect.apply(r6, r0, [r4]);
        r7 = r4.waitStartOf;
        r4 = r1.session;
        r6 = r4.deviceId;
        r4 = r1.session;
        r4 = Reflect.apply(r7, r0, [r8, r6, r4]);
        r4 = r5 - r4;
        return r4;
      }
      r3 = r3[1];
      r2 = r2.status;
      r2 = r3[r2];
      r1 = r1.status;
      r1 = r3[r1];
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  return make1815(void 0);
};
