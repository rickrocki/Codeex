// Metro 2558 · workflowMembers
module.exports = function(H) {
  // F2559
  function make2559(env) {
    return H.capture(function module2558(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_workflowMembers = make17428(void 0);
      scope[4] = fn_workflowMembers;
      scope[12] = make17435(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyWorkflowRuns = make17436(scope);
      exports.pruneWorkflowRuns = make17438(scope);
      exports.resetWorkflowRuns = make17437(scope);
      exports.sourceWorkflowText = void 0;
      exports.subscribeWorkflowRuns = make17440(scope);
      exports.workflowHasContent = make17427(void 0);
      exports.workflowMemberCount = make17429(scope);
      exports.workflowMemberLabel = make17431(scope);
      exports.workflowMembers = fn_workflowMembers;
      exports.workflowPhaseLabel = make17430(scope);
      exports.workflowPhaseSummary = make17432(scope);
      exports.workflowRunningCount = make17433(scope);
      exports.workflowRunsFromFrame = make17434(scope);
      exports.workflowRunsSnapshot = make17439(scope);
      exports.workflowStatusLabel = make17426(scope);
      const fn_sourceWorkflowText = make17441(scope);
      scope[2] = fn_sourceWorkflowText;
      exports.sourceWorkflowText = fn_sourceWorkflowText;
      const value2 = {running: "chat.workflow.running", completed: "chat.workflow.done", failed: "chat.workflow.failed", cancelled: "chat.workflow.stopped", interrupted: "chat.workflow.interrupted"};
      scope[3] = value2;
      const value3 = ["running", "failed", "cancelled", "interrupted"];
      scope[5] = value3;
      const value4 = {running: "chat.workflow.statusCountRunning", completed: "chat.workflow.statusCountCompleted", failed: "chat.workflow.statusCountFailed", cancelled: "chat.workflow.statusCountCancelled", interrupted: "chat.workflow.statusCountInterrupted"};
      scope[6] = value4;
      const value5 = ["running", "completed", "failed", "cancelled", "interrupted"];
      scope[7] = value5;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[8] = value7;
      scope[9] = 4;
      const value8 = [];
      scope[10] = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[11] = value10;
      return void 0;
    }, env);
  }

  // F17426 · workflowStatusLabel
  function make17426(env) {
    return H.capture(function workflowStatusLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r4[2];
      }
      r2 = arg1;
      r4 = r4[3];
      r2 = r4[r2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = r4.running;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F17427 · workflowHasContent
  function make17427(env) {
    return H.capture(function workflowHasContent(arg1) {
      const get_phases = arg1.phases;
      const get_some = get_phases.some;
      const value = make27853(void 0);
      return Reflect.apply(get_some, get_phases, [value]);
    }, env);
  }

  // F17428 · workflowMembers
  function make17428(env) {
    return H.capture(function workflowMembers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = [];
              r1 = arg1;
              r1 = r1.phases;
              r4 = null;
              if (!(r1 == r4)) { block = 23; continue; }
              r1 = [];
            case 23:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 31:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 107; continue; }
              handler = 100;
              r7 = r5.members;
              if (!(r7 == r4)) { block = 59; continue; }
              r7 = [];
            case 59:
              handler = 100;
              r5 = r7;
              r6 = H.begin(r5);
            case 65:
              handler = 100;
              r7 = r5;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r7 = r6;
              if (r7 === r1) { block = 98; continue; }
              handler = 91;
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 65; continue;
            case 91:
              handler = 100;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 98:
              handler = 100;
              block = 31; continue;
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

  // F17429 · workflowMemberCount
  function make17429(env) {
    return H.capture(function workflowMemberCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[2];
      }
      r4 = arg1;
      r2 = {count: null};
      r1 = r1[4];
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.length;
      r2.count = r1;
      r1 = "chat.workflow.members";
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F17430 · workflowPhaseLabel
  function make17430(env) {
    return H.capture(function workflowPhaseLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = r2[2];
      }
      r2 = arg1;
      r1 = null;
      if (!(r2 === r1)) {
        r4 = "";
        if (!(!(r2 === r4))) {
          r4 = "chat.workflow.phaseEmpty";
          r2 = Reflect.apply(r3, r0, [r4]);
        }
        return r2;
      }
      r2 = "chat.workflow.phaseUnassigned";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F17431 · workflowMemberLabel
  function make17431(env) {
    return H.capture(function workflowMemberLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r1 = arg1;
      r4 = r1.label;
      r2 = "";
      if (!(r4 === r2)) {
        r1 = r1.label;
      } else {
        r2 = "chat.workflow.memberEmpty";
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F17432 · workflowPhaseSummary
  function make17432(env) {
    return H.capture(function workflowPhaseSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arguments[1];
              r2 = void 0;
              if (!(r3 === r2)) { block = 16; continue; }
              r3 = r0[2];
            case 16:
              handler = -1;
              r1 = H.scope(env);
              r4 = arg1;
              r1[0] = r3;
              r1[1] = r2;
              r1[2] = r2;
              r5 = globalThis;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r17 = r6;
              r5 = Reflect.construct(r5, []);
              r7 = H.isObject(r5) ? r5 : r6;
              r1[1] = r7;
              r8 = r4.members;
              r6 = null;
              if (!(r8 == r6)) { block = 77; continue; }
              r8 = [];
            case 77:
              handler = -1;
              r4 = r8;
              r5 = H.begin(r4);
              r8 = 1;
              r9 = 0;
            case 88:
              handler = -1;
              r10 = r4;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r11 = r5;
              if (r11 === r2) { block = 152; continue; }
              handler = 145;
              r12 = r7.set;
              r11 = r10.status;
              r13 = r7.get;
              r10 = r10.status;
              r10 = Reflect.apply(r13, r7, [r10]);
              if (!(r10 == r6)) { block = 133; continue; }
              r10 = 0;
            case 133:
              handler = 145;
              r10 = r10 + r8;
              r10 = Reflect.apply(r12, r7, [r11, r10]);
              block = 88; continue;
            case 145:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 152:
              handler = -1;
              r5 = make27854(r1);
              r1[2] = r5;
              r7 = r0[5];
              r6 = r7.filter;
              r4 = make27855(r1);
              r7 = Reflect.apply(r6, r7, [r4]);
              r4 = r7.length;
              if (r4 === r9) { block = 282; continue; }
              r6 = r7.includes;
              r4 = "interrupted";
              r4 = Reflect.apply(r6, r7, [r4]);
              r6 = r7;
              if (!r4) { block = 251; continue; }
              r4 = "completed";
              r4 = Reflect.apply(r5, r2, [r4]);
              r6 = r7;
              if (!(r4 > r9)) { block = 251; continue; }
              r4 = ["completed"];
              r16 = r4;
              r15 = r7;
              r14 = r8;
              r7 = H.append(r16, r15, r14);
              r6 = r4;
            case 251:
              handler = -1;
              r4 = r6.map;
              r1 = make27856(r1);
              r6 = Reflect.apply(r4, r6, [r1]);
              r4 = r6.join;
              r1 = " · ";
              r1 = Reflect.apply(r4, r6, [r1]);
              return r1;
            case 282:
              handler = -1;
              r0 = r0[6];
              r1 = r0.completed;
              r0 = {count: null};
              r4 = "completed";
              r4 = Reflect.apply(r5, r2, [r4]);
              r0.count = r4;
              r0 = Reflect.apply(r3, r2, [r1, r0]);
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

  // F17433 · workflowRunningCount
  function make17433(env) {
    return H.capture(function workflowRunningCount(arg1) {
      const value = env[4];
      const value2 = value(arg1);
      const get_filter = value2.filter;
      const value3 = make27857(void 0);
      const value4 = Reflect.apply(get_filter, value2, [value3]);
      return value4.length;
    }, env);
  }

  // F17434 · workflowRunsFromFrame
  function make17434(env) {
    return H.capture(function workflowRunsFromFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 30; continue; }
              return r0;
            case 30:
              handler = -1;
              r6 = H.scope(env);
              r6[0] = r0;
              r5 = make27858(r6);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = void 0;
              r1 = 0;
            case 52:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r3) { block = 89; continue; }
              handler = 82;
              r6[1] = r7;
              r7 = Reflect.apply(r5, r3, []);
              if (r7 === r1) { block = 80; continue; }
              block = 52; continue;
            case 80:
              handler = 82;
              block = 52; continue;
            case 82:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 89:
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

  // F17435 · notify
  function make17435(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[11];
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

  // F17436 · applyWorkflowRuns
  function make17436(env) {
    return H.capture(function applyWorkflowRuns(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r17 = arg1;
            r16 = arg2;
            r14 = r13[8];
            r15 = r14.get;
            r15 = Reflect.apply(r15, r14, [r17]);
            r12 = void 0;
            if (r15 === r12) { block = 466; continue; }
            r19 = r15.length;
            r18 = r16.length;
            r8 = false;
            if (!(r19 === r18)) { block = 463; continue; }
            r18 = r15.length;
            r4 = 0;
            r10 = r4 < r18;
            r2 = 1;
            r6 = 0;
            r8 = true;
            if (!r10) { block = 463; continue; }
          case 75:
            r20 = r15[r6];
            r19 = r16[r6];
            r21 = r20.id;
            r18 = r19.id;
            r7 = r6;
            r8 = false;
            if (!(r21 === r18)) { block = 463; continue; }
            r21 = r20.status;
            r18 = r19.status;
            r8 = false;
            if (!(r21 === r18)) { block = 463; continue; }
            r21 = r20.name;
            r18 = r19.name;
            r8 = false;
            if (!(r21 === r18)) { block = 463; continue; }
            r18 = r20.phases;
            r21 = r18.length;
            r18 = r19.phases;
            r18 = r18.length;
            r8 = false;
            if (!(r21 === r18)) { block = 463; continue; }
            r18 = r20.phases;
            r18 = r18.length;
            r10 = r4 < r18;
            r3 = 0;
            if (!r10) { block = 439; continue; }
          case 197:
            r18 = r20.phases;
            r22 = r18[r3];
            r18 = r19.phases;
            r21 = r18[r3];
            r23 = r22.key;
            r18 = r21.key;
            r5 = r3;
            r8 = false;
            if (!(r23 === r18)) { block = 463; continue; }
            r23 = r22.phase;
            r18 = r21.phase;
            r8 = false;
            if (!(r23 === r18)) { block = 463; continue; }
            r18 = r22.members;
            r23 = r18.length;
            r18 = r21.members;
            r18 = r18.length;
            r8 = false;
            if (!(r23 === r18)) { block = 463; continue; }
            r18 = r22.members;
            r18 = r18.length;
            r10 = r4 < r18;
            r0 = 0;
            if (!r10) { block = 417; continue; }
          case 309:
            r18 = r22.members;
            r23 = r18[r0];
            r18 = r21.members;
            r18 = r18[r0];
            r25 = r23.seq;
            r24 = r18.seq;
            r1 = r0;
            r8 = false;
            if (!(r25 === r24)) { block = 463; continue; }
            r25 = r23.label;
            r24 = r18.label;
            r8 = false;
            if (!(r25 === r24)) { block = 463; continue; }
            r25 = r23.status;
            r24 = r18.status;
            r8 = false;
            if (!(r25 === r24)) { block = 463; continue; }
            r23 = r23.childId;
            r18 = r18.childId;
            r8 = false;
            if (!(r23 === r18)) { block = 463; continue; }
            r0 = r1 + r2;
            r18 = r22.members;
            r18 = r18.length;
            if (r0 < r18) { block = 309; continue; }
          case 417:
            r3 = r5 + r2;
            r18 = r20.phases;
            r18 = r18.length;
            if (r3 < r18) { block = 197; continue; }
          case 439:
            r7 = r7 + r2;
            r18 = r15.length;
            r10 = r7 < r18;
            r6 = r7;
            r8 = true;
            if (r10) { block = 75; continue; }
          case 463:
            if (r8) { block = 583; continue; }
          case 466:
            r15 = r14.delete;
            r15 = Reflect.apply(r15, r14, [r17]);
            r15 = r14.set;
            r18 = r16.length;
            r6 = 0;
            if (!(r18 === r6)) { block = 496; continue; }
            r16 = r13[10];
          case 496:
            r15 = Reflect.apply(r15, r14, [r17, r16]);
            r14 = r14.size;
            r8 = r13[9];
            if (!(r14 > r8)) { block = 573; continue; }
          case 515:
            r14 = r13[8];
            r15 = r14.keys;
            r16 = Reflect.apply(r15, r14, []);
            r15 = r16.next;
            r15 = Reflect.apply(r15, r16, []);
            r16 = r15.done;
            if (r16) { block = 573; continue; }
            r16 = r14.delete;
            r15 = r15.value;
            r15 = Reflect.apply(r16, r14, [r15]);
            r14 = r14.size;
            r8 = r13[9];
            if (r14 > r8) { block = 515; continue; }
          case 573:
            r13 = r13[12];
            r8 = Reflect.apply(r13, r12, []);
            return r12;
          case 583:
            return r12;
        }
      }
    }, env);
  }

  // F17437 · resetWorkflowRuns
  function make17437(env) {
    return H.capture(function resetWorkflowRuns(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r4 = r2[8];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      r2 = r2[12];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F17438 · pruneWorkflowRuns
  function make17438(env) {
    return H.capture(function pruneWorkflowRuns(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = H.scope(null);
      r7 = arg1;
      r5 = arg2;
      r4[0] = r5;
      r6 = r3[8];
      r5 = r6.get;
      r5 = Reflect.apply(r5, r6, [r7]);
      if (r5) {
        r8 = r5.length;
        r0 = 0;
        if (!(r8 === r0)) {
          r8 = r5.filter;
          r4 = make27859(r4);
          r4 = Reflect.apply(r8, r5, [r4]);
          r8 = r4.length;
          r5 = r5.length;
          if (!(r8 === r5)) {
            r5 = r6.delete;
            r5 = Reflect.apply(r5, r6, [r7]);
            r5 = r6.set;
            r8 = r4.length;
            if (!(!(r8 === r0))) {
              r4 = r3[10];
            }
            r4 = Reflect.apply(r5, r6, [r7, r4]);
            r3 = r3[12];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, []);
            return r1;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17439 · workflowRunsSnapshot
  function make17439(env) {
    return H.capture(function workflowRunsSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[8];
      r3 = r4.get;
      r1 = arg1;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[10];
      }
      return r1;
    }, env);
  }

  // F17440 · subscribeWorkflowRuns
  function make17440(env) {
    return H.capture(function subscribeWorkflowRuns(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[11];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27860(scope);
    }, env);
  }

  // F17441 · sourceWorkflowText
  function make17441(env) {
    return H.capture(function sourceWorkflowText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27853
  function make27853(env) {
    return H.capture(function fn27853(arg1) {
      const get_members = arg1.members;
      const get_length = get_members.length;
      return get_length > 0;
    }, env);
  }

  // F27854 · countOf
  function make27854(env) {
    return H.capture(function countOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F27855
  function make27855(env) {
    return H.capture(function fn27855(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[2];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r4 = arg1;
      r3 = r2[1];
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r0 = 0;
      r1 = r2 > r0;
      return r1;
    }, env);
  }

  // F27856
  function make27856(env) {
    return H.capture(function fn27856(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = arg1;
      r4 = r2[0];
      r3 = env.p;
      r3 = r3[6];
      r3 = r3[r6];
      r5 = r2[2];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r2[1];
      r2 = r5.get;
      r5 = Reflect.apply(r2, r5, [r6]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r2 = {count: null};
      r2.count = r5;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F27857
  function make27857(env) {
    return H.capture(function fn27857(arg1) {
      const get_status = arg1.status;
      return get_status === "running";
    }, env);
  }

  // F27858 · _loop
  function make27858(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r6 = r2[1];
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r3 = r6.id;
          r7 = "";
          r9 = r7;
          if (!(!(typeof r3 === "string"))) {
            r9 = r6.id;
          }
          if (!(r9 === r7)) {
            r8 = env.p;
            r3 = H.scope(r8);
            r5 = [];
            r3[0] = r5;
            r4 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r4 = r6.phases;
            r4 = Reflect.apply(r10, r11, [r4]);
            if (!(r4)) {
              r10 = [];
            } else {
              r10 = r6.phases;
            }
            r4 = r10.forEach;
            r3 = make34491(r3);
            r3 = Reflect.apply(r4, r10, [r3]);
            r4 = r2[0];
            r3 = r4.push;
            r2 = {id: null, name: null, status: null, phases: null};
            r2.id = r9;
            r9 = r6.name;
            if (!(!(typeof r9 === "string"))) {
              r7 = r6.name;
            }
            r2.name = r7;
            r7 = r6.status;
            r9 = "running";
            r6 = r9;
            if (!(!(typeof r7 === "string"))) {
              r10 = r8[7];
              r8 = r10.includes;
              r8 = Reflect.apply(r8, r10, [r7]);
              r6 = r9;
              if (r8) {
                r6 = r7;
              }
            }
            r2.status = r6;
            r2.phases = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = void 0;
            return r1;
          }
          r0 = 0;
          return r0;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F27859
  function make27859(env) {
    return H.capture(function fn27859(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_has, value, [get_id]);
      return !value2;
    }, env);
  }

  // F27860
  function make27860(env) {
    return H.capture(function fn27860() {
      const get_p = env.p;
      const value = get_p[11];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F34491
  function make34491(env) {
    return H.capture(function fn34491(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 210; continue; }
            if (!(typeof r6 === "object")) { block = 210; continue; }
            r1 = env.p;
            r3 = H.scope(r1);
            r4 = [];
            r3[0] = r4;
            r1 = globalThis;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r2 = r6.members;
            r2 = Reflect.apply(r5, r7, [r2]);
            if (r2) { block = 68; continue; }
            r7 = [];
            block = 74; continue;
          case 68:
            r7 = r6.members;
          case 74:
            r2 = env;
            r5 = r7.forEach;
            r3 = make37628(r3);
            r3 = Reflect.apply(r5, r7, [r3]);
            r3 = r2[0];
            r2 = r3.push;
            r5 = r6.key;
            if (!(typeof r5 === "string")) { block = 127; continue; }
            r7 = r6.key;
            r5 = "";
            if (!(r7 === r5)) { block = 154; continue; }
          case 127:
            r7 = arg2;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "phase-";
            r5 = Reflect.apply(r5, r1, [r7]);
            block = 159; continue;
          case 154:
            r5 = r6.key;
          case 159:
            r1 = {key: null, phase: null, members: null};
            r1.key = r5;
            r7 = r6.phase;
            r5 = null;
            if (!(typeof r7 === "string")) { block = 193; continue; }
            r5 = r6.phase;
          case 193:
            r1.phase = r5;
            r1.members = r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
          case 210:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37628
  function make37628(env) {
    return H.capture(function fn37628(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r1 = env;
          r4 = arg2;
          r3 = r1[0];
          r2 = r3.push;
          r1 = r5.seq;
          if (!(!(typeof r1 === "number"))) {
            r4 = r5.seq;
          }
          r1 = {seq: null, label: null, status: null, childId: null};
          r1.seq = r4;
          r7 = r5.label;
          r4 = "";
          r6 = r4;
          if (!(!(typeof r7 === "string"))) {
            r6 = r5.label;
          }
          r1.label = r6;
          r7 = r5.status;
          r9 = "running";
          r6 = r9;
          if (!(!(typeof r7 === "string"))) {
            r8 = env.p;
            r10 = r8[7];
            r8 = r10.includes;
            r8 = Reflect.apply(r8, r10, [r7]);
            r6 = r9;
            if (r8) {
              r6 = r7;
            }
          }
          r1.status = r6;
          r6 = r5.childId;
          if (!(!(typeof r6 === "string"))) {
            r4 = r5.childId;
          }
          r1.childId = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2559(void 0);
};
