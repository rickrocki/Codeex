// Metro 2675 · teamCounts
module.exports = function(H) {
  // F2676
  function make2676(env) {
    return H.capture(function module2675(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_teamCounts = make17894(void 0);
      scope[5] = fn_teamCounts;
      scope[10] = make17901(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TEAM_MEMBER_STATUS_KEYS = void 0;
      exports.TEAM_TASK_STATUS_KEYS = void 0;
      exports.fillMemberTitles = make17905(scope);
      exports.memberMatchesFilter = make17890(void 0);
      exports.mergeMemberStatus = make17907(void 0);
      exports.orderMembers = make17892(void 0);
      exports.orderTasks = make17893(void 0);
      exports.readCatalogMembers = make17903(scope);
      exports.readListMembers = make17904(scope);
      exports.readTeamProjection = make17902(scope);
      exports.sourceTeamText = void 0;
      exports.teamBusy = make17895(void 0);
      exports.teamCounts = fn_teamCounts;
      exports.teamDotState = make17897(void 0);
      exports.teamHasContent = make17906(void 0);
      exports.teamMemberAddress = make17908(void 0);
      exports.teamMemberDotState = make17889(void 0);
      exports.teamMemberLabel = make17899(scope);
      exports.teamSummary = make17896(scope);
      exports.teamTaskDetail = make17898(scope);
      exports.teamTaskDotState = make17891(void 0);
      exports.teamTaskLabel = make17900(scope);
      exports.teamTitle = void 0;
      const fn_sourceTeamText = make17909(scope);
      scope[2] = fn_sourceTeamText;
      exports.sourceTeamText = fn_sourceTeamText;
      const value2 = {running: "chat.team.memberRunning", inactive: "chat.todo.completed", provisioning: "chat.team.memberPreparing", failed: "chat.team.memberFailed", completed: "chat.todo.completed"};
      exports.TEAM_MEMBER_STATUS_KEYS = value2;
      scope[3] = value2;
      const value3 = {pending: "chat.todo.pending", in_progress: "chat.todo.inProgress", completed: "chat.todo.completed"};
      exports.TEAM_TASK_STATUS_KEYS = value3;
      scope[4] = value3;
      exports.teamTitle = make17910(scope);
      scope[6] = 200;
      scope[7] = 64;
      scope[8] = 200;
      scope[9] = 120;
      return void 0;
    }, env);
  }

  // F17889 · teamMemberDotState
  function make17889(env) {
    return H.capture(function teamMemberDotState(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.status;
      r0 = "running";
      if (!(r0 === r1)) {
        r0 = "provisioning";
        if (!(r0 === r1)) {
          r0 = "failed";
          if (!(r0 === r1)) {
            r0 = "completed";
            if (!(r0 === r1)) {
              r0 = "done";
              return r0;
            }
            r0 = "done";
            return r0;
          }
          r0 = "error";
          return r0;
        }
        r0 = "warning";
        return r0;
      }
      r0 = "ongoing";
      return r0;
    }, env);
  }

  // F17890 · memberMatchesFilter
  function make17890(env) {
    return H.capture(function memberMatchesFilter(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg2;
      r2 = "all";
      if (!(r4 === r2)) {
        r2 = arg1;
        r3 = "running";
        if (!(r4 === r3)) {
          r5 = "completed";
          if (!(r4 === r5)) {
            r4 = r2.status;
            r0 = r4 !== r3;
            if (r0) {
              r4 = r2.status;
              r0 = r4 !== r5;
            }
            return r0;
          }
          r4 = r2.status;
          r0 = r4 === r5;
          return r0;
        }
        r2 = r2.status;
        r0 = r2 === r3;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17891 · teamTaskDotState
  function make17891(env) {
    return H.capture(function teamTaskDotState(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.status;
      r1 = "completed";
      if (!(r1 === r2)) {
        r1 = "in_progress";
        if (!(r1 === r2)) {
          r1 = r0.ready;
          r0 = "warning";
          if (r1) {
            r0 = "idle";
          }
          return r0;
        }
        r0 = "ongoing";
        return r0;
      }
      r0 = "done";
      return r0;
    }, env);
  }

  // F17892 · orderMembers
  function make17892(env) {
    return H.capture(function orderMembers(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make28326(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F17893 · orderTasks
  function make17893(env) {
    return H.capture(function orderTasks(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make28327(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F17894 · teamCounts
  function make17894(env) {
    return H.capture(function teamCounts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = {members: 0, running: 0, tasks: 0, openTasks: 0, doneTasks: 0};
              r2 = r1.members;
              r6 = r2;
              r3 = H.begin(r6);
              r5 = 1;
              r2 = "running";
              r4 = void 0;
            case 34:
              handler = -1;
              r7 = r6;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r4) { block = 97; continue; }
              handler = 90;
              r8 = r0.members;
              r8 = r8 + r5;
              r0.members = r8;
              r7 = r7.status;
              if (!(r7 === r2)) { block = 88; continue; }
              r7 = r0.running;
              r7 = r7 + r5;
              r0.running = r7;
            case 88:
              handler = 90;
              block = 34; continue;
            case 90:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 97:
              handler = -1;
              r1 = r1.tasks;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "completed";
            case 113:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 195; continue; }
              handler = 188;
              r7 = r0.tasks;
              r7 = r7 + r5;
              r0.tasks = r7;
              r6 = r6.status;
              if (r6 === r1) { block = 170; continue; }
              r6 = r0.openTasks;
              r6 = r6 + r5;
              r0.openTasks = r6;
              block = 186; continue;
            case 170:
              handler = 188;
              r6 = r0.doneTasks;
              r6 = r6 + r5;
              r0.doneTasks = r6;
            case 186:
              handler = 188;
              block = 113; continue;
            case 188:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 195:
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

  // F17895 · teamBusy
  function make17895(env) {
    return H.capture(function teamBusy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = r1.tasks;
      r3 = r4.some;
      r0 = void 0;
      r2 = make28328(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = r1.members;
        r2 = r3.some;
        r1 = make28329(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17896 · teamSummary
  function make17896(env) {
    return H.capture(function teamSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = r2[2];
      }
      r3 = arg1;
      r2 = r2[5];
      r2 = Reflect.apply(r2, r1, [r3]);
      r3 = r2.members;
      r0 = 0;
      if (!(r3 > r0)) {
        r3 = "chat.team.noMembers";
        r3 = Reflect.apply(r6, r1, [r3]);
      } else {
        r5 = {count: null};
        r4 = r2.members;
        r5.count = r4;
        r4 = "chat.team.members";
        r3 = Reflect.apply(r6, r1, [r4, r5]);
      }
      r4 = [];
      r4[0] = r3;
      r3 = r2.openTasks;
      if (!(!(r3 > r0))) {
        r3 = r4.push;
        r5 = {count: null};
        r2 = r2.openTasks;
        r5.count = r2;
        r2 = "chat.team.openTasks";
        r2 = Reflect.apply(r6, r1, [r2, r5]);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r3 = r4.join;
      r2 = " · ";
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F17897 · teamDotState
  function make17897(env) {
    return H.capture(function teamDotState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r7 = r4.members;
      r6 = r7.some;
      r3 = void 0;
      r5 = make28330(r3);
      r5 = Reflect.apply(r6, r7, [r5]);
      if (!(r5)) {
        r7 = r4.members;
        r6 = r7.some;
        r5 = make28331(r3);
        r5 = Reflect.apply(r6, r7, [r5]);
        if (!(r5)) {
          r7 = r4.members;
          r6 = r7.some;
          r5 = make28332(r3);
          r5 = Reflect.apply(r6, r7, [r5]);
          if (!(r5)) {
            r4 = r4.diagnostics;
            r1 = null;
            r2 = r4 == r1;
            r3 = void 0;
            if (!(r2)) {
              r3 = r4.length;
            }
            if (!(!(r3 == r1))) {
              r3 = 0;
            }
            r0 = 0;
            if (!(r3 > r0)) {
              r3 = "idle";
              return r3;
            }
          }
          r3 = "error";
          return r3;
        }
        r3 = "warning";
        return r3;
      }
      r3 = "ongoing";
      return r3;
    }, env);
  }

  // F17898 · teamTaskDetail
  function make17898(env) {
    return H.capture(function teamTaskDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r5[2];
      }
      r3 = arg1;
      r6 = [];
      r7 = r3.ownerName;
      if (r7) {
        r8 = r6.push;
        r7 = r3.ownerName;
        r7 = Reflect.apply(r8, r6, [r7]);
      }
      r8 = r3.status;
      r7 = "pending";
      if (!(!(r8 === r7))) {
        r7 = r3.ready;
        if (!(r7)) {
          r7 = r3.blockedByCount;
          r2 = null;
          if (!(!(r7 == r2))) {
            r7 = 0;
          }
          r0 = 0;
          if (!(!(r7 > r0))) {
            r8 = r6.push;
            r7 = r3.blockedByCount;
            if (!(!(r7 == r2))) {
              r7 = 0;
            }
            r9 = {count: null};
            r9.count = r7;
            r7 = "chat.team.blockedBy";
            r7 = Reflect.apply(r4, r1, [r7, r9]);
            r7 = Reflect.apply(r8, r6, [r7]);
          }
        }
      }
      r7 = r6.length;
      r0 = 0;
      if (!(r7 > r0)) {
        r5 = r5[4];
        r3 = r3.status;
        r3 = r5[r3];
        r3 = Reflect.apply(r4, r1, [r3]);
      } else {
        r5 = r6.join;
        r4 = " · ";
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F17899 · teamMemberLabel
  function make17899(env) {
    return H.capture(function teamMemberLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r4[2];
      }
      r1 = arg1;
      r5 = r1.title;
      if (!(r5)) {
        r5 = r1.name;
      }
      r2 = {name: null, status: null};
      r2.name = r5;
      r4 = r4[3];
      r1 = r1.status;
      r1 = r4[r1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r2.status = r1;
      r1 = "chat.team.memberLabel";
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F17900 · teamTaskLabel
  function make17900(env) {
    return H.capture(function teamTaskLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r5[2];
      }
      r2 = arg1;
      r1 = r2.ownerName;
      if (!(r1)) {
        r3 = {subject: null, status: null};
        r1 = r2.subject;
        r3.subject = r1;
        r6 = r5[4];
        r1 = r2.status;
        r1 = r6[r1];
        r1 = Reflect.apply(r4, r0, [r1]);
        r3.status = r1;
        r1 = "chat.team.taskLabel";
        r1 = Reflect.apply(r4, r0, [r1, r3]);
      } else {
        r3 = {subject: null, status: null, owner: null};
        r6 = r2.subject;
        r3.subject = r6;
        r6 = r5[4];
        r5 = r2.status;
        r5 = r6[r5];
        r5 = Reflect.apply(r4, r0, [r5]);
        r3.status = r5;
        r2 = r2.ownerName;
        r3.owner = r2;
        r2 = "chat.team.taskLabelOwner";
        r1 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F17901 · requiredText
  function make17901(env) {
    return H.capture(function requiredText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
        if (!(r4)) {
          r1 = "";
          return r1;
        }
        r3 = arg2;
        r2 = r4.length;
        r1 = r4;
        if (!(!(r2 > r3))) {
          r2 = r4.slice;
          r0 = 0;
          r5 = Reflect.apply(r2, r4, [r0, r3]);
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r3 = "…";
          r2 = "";
          r1 = Reflect.apply(r4, r2, [r5, r3]);
        }
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F17902 · readTeamProjection
  function make17902(env) {
    return H.capture(function readTeamProjection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r20 = env;
              r3 = arg1;
              r12 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r9 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              if (!r3) { block = 1233; continue; }
              if (!(typeof r3 === "object")) { block = 1233; continue; }
              r11 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r3]);
              if (r0) { block = 1233; continue; }
              r0 = r3.enabled;
              if (typeof r0 === "boolean") { block = 139; continue; }
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r0 = r3.members;
              r0 = Reflect.apply(r1, r2, [r0]);
              if (r0) { block = 139; continue; }
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r0 = r3.tasks;
              r0 = Reflect.apply(r1, r2, [r0]);
              if (r0) { block = 139; continue; }
              r0 = null;
              return r0;
            case 139:
              handler = -1;
              r2 = [];
              r0 = H.globalValue("Set");
              r1 = void 0;
              r36 = r1;
              r0 = Reflect.construct(r0, []);
              r8 = H.isObject(r0) ? r0 : r1;
              r4 = H.globalValue("Array");
              r1 = r4.isArray;
              r0 = r3.members;
              r0 = Reflect.apply(r1, r4, [r0]);
              if (r0) { block = 195; continue; }
              r0 = [];
              block = 201; continue;
            case 195:
              handler = -1;
              r0 = r3.members;
            case 201:
              handler = -1;
              r7 = r0;
              r1 = H.begin(r7);
              r6 = "failed";
              r10 = "completed";
              r5 = "teammate";
              r4 = "provisioning";
              r0 = "lead";
            case 231:
              handler = -1;
              r29 = r7;
              step = H.next(r1); if (step) { r29 = step.value; } else { r1 = r29 = void 0; };
              r30 = r1;
              if (r30 === r12) { block = 570; continue; }
              handler = 563;
              r28 = r29;
              if (!r29) { block = 558; continue; }
              r29 = r28;
              if (!(typeof r29 === "object")) { block = 558; continue; }
              r30 = r28;
              r27 = r30;
              r32 = r20[10];
              r23 = r32;
              r31 = r30.id;
              r29 = r20[6];
              r22 = r29;
              r29 = Reflect.apply(r32, r12, [r31, r29]);
              r26 = r29;
              r31 = r30.name;
              r30 = r20[9];
              r21 = r30;
              r25 = Reflect.apply(r32, r12, [r31, r30]);
              if (!r29) { block = 553; continue; }
              r29 = r25;
              if (!r29) { block = 553; continue; }
              r30 = r8.has;
              r29 = r26;
              r29 = Reflect.apply(r30, r8, [r29]);
              if (r29) { block = 553; continue; }
              r30 = r8.add;
              r29 = r26;
              r29 = Reflect.apply(r30, r8, [r29]);
              r29 = r27;
              r29 = r29.role;
              if (r29 === r0) { block = 548; continue; }
              r24 = r5;
              r29 = r27;
              r29 = r29.phase;
              r32 = r4;
              if (r29 === r32) { block = 421; continue; }
              r29 = r27;
              r30 = r29.phase;
              r29 = r10;
              if (!(r30 === r6)) { block = 418; continue; }
              r29 = r6;
            case 418:
              handler = 563;
              r32 = r29;
            case 421:
              handler = 563;
              r31 = r23;
              r29 = r27;
              r30 = r29.error;
              r29 = r21;
              r31 = Reflect.apply(r31, r12, [r30, r29]);
              r9 = r31;
              r30 = r2.push;
              r29 = {id: null, name: null, role: null, status: null};
              r33 = r26;
              r29.id = r33;
              r33 = r25;
              r29.name = r33;
              r33 = r24;
              r29.role = r33;
              r29.status = r32;
              if (r31) { block = 491; continue; }
              r31 = {};
              block = 507; continue;
            case 491:
              handler = 563;
              r32 = {error: null};
              r33 = r9;
              r32.error = r33;
              r31 = r32;
            case 507:
              handler = 563;
              r35 = r29;
              r34 = r31;
              r31 = H.spread(r35, r34);
              r29 = Reflect.apply(r30, r2, [r29]);
              r30 = r2.length;
              r29 = r20[7];
              if (r30 >= r29) { block = 540; continue; }
              block = 231; continue;
            case 540:
              handler = -1;
              r29 = r1;
              H.close(r29, false);
              block = 570; continue;
            case 548:
              handler = 563;
              block = 231; continue;
            case 553:
              handler = 563;
              block = 231; continue;
            case 558:
              handler = 563;
              block = 231; continue;
            case 563:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 570:
              handler = -1;
              r1 = [];
              r0 = H.globalValue("Set");
              r4 = void 0;
              r36 = r4;
              r0 = Reflect.construct(r0, []);
              r9 = H.isObject(r0) ? r0 : r4;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r0 = r3.tasks;
              r0 = Reflect.apply(r4, r5, [r0]);
              if (r0) { block = 626; continue; }
              r0 = [];
              block = 632; continue;
            case 626:
              handler = -1;
              r0 = r3.tasks;
            case 632:
              handler = -1;
              r8 = r0;
              r5 = H.begin(r8);
              r7 = 0;
              r4 = true;
              r6 = "in_progress";
              r0 = "pending";
            case 650:
              handler = -1;
              r24 = r8;
              step = H.next(r5); if (step) { r24 = step.value; } else { r5 = r24 = void 0; };
              r25 = r5;
              if (r25 === r12) { block = 1200; continue; }
              handler = 1193;
              r19 = r24;
              if (!r24) { block = 1188; continue; }
              r24 = r19;
              if (!(typeof r24 === "object")) { block = 1188; continue; }
              r25 = r19;
              r18 = r25;
              r27 = r20[10];
              r23 = r27;
              r26 = r25.id;
              r24 = r20[6];
              r22 = r24;
              r24 = Reflect.apply(r27, r12, [r26, r24]);
              r17 = r24;
              r26 = r25.subject;
              r25 = r20[9];
              r21 = r25;
              r16 = Reflect.apply(r27, r12, [r26, r25]);
              if (!r24) { block = 1183; continue; }
              r24 = r16;
              if (!r24) { block = 1183; continue; }
              r25 = r9.has;
              r24 = r17;
              r24 = Reflect.apply(r25, r9, [r24]);
              if (r24) { block = 1183; continue; }
              r24 = r18;
              r24 = r24.status;
              if (r24 === r0) { block = 813; continue; }
              r24 = r18;
              r24 = r24.status;
              if (r24 === r6) { block = 813; continue; }
              r24 = r18;
              r24 = r24.status;
              if (!(r24 === r10)) { block = 1178; continue; }
            case 813:
              handler = 1193;
              r25 = r9.add;
              r24 = r17;
              r24 = Reflect.apply(r25, r9, [r24]);
              r26 = H.globalValue("Array");
              r25 = r26.isArray;
              r24 = r18;
              r24 = r24.blockedBy;
              r25 = Reflect.apply(r25, r26, [r24]);
              r24 = 0;
              if (!r25) { block = 885; continue; }
              r25 = r18;
              r27 = r25.blockedBy;
              r26 = r27.filter;
              r25 = make28333(r12);
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r25.length;
            case 885:
              handler = 1193;
              r15 = r24;
              r26 = H.globalValue("Array");
              r25 = r26.isArray;
              r24 = r18;
              r24 = r24.writeScopeWarnings;
              r25 = Reflect.apply(r25, r26, [r24]);
              r24 = 0;
              if (!r25) { block = 932; continue; }
              r25 = r18;
              r25 = r25.writeScopeWarnings;
              r24 = r25.length;
            case 932:
              handler = 1193;
              r14 = r24;
              r26 = r23;
              r24 = r18;
              r25 = r24.ownerName;
              r24 = r21;
              r26 = Reflect.apply(r26, r12, [r25, r24]);
              if (r26) { block = 982; continue; }
              r27 = r23;
              r24 = r18;
              r25 = r24.ownerId;
              r24 = r22;
              r26 = Reflect.apply(r27, r12, [r25, r24]);
            case 982:
              handler = 1193;
              r13 = r26;
              r25 = r1.push;
              r24 = {id: null, subject: null, status: null, ready: null};
              r27 = r17;
              r24.id = r27;
              r27 = r16;
              r24.subject = r27;
              r27 = r18;
              r28 = r27.status;
              r24.status = r28;
              r27 = r27.ready;
              r27 = r27 === r4;
              r24.ready = r27;
              if (r26) { block = 1047; continue; }
              r26 = {};
              block = 1063; continue;
            case 1047:
              handler = 1193;
              r27 = {ownerName: null};
              r28 = r13;
              r27.ownerName = r28;
              r26 = r27;
            case 1063:
              handler = 1193;
              r35 = r24;
              r34 = r26;
              r26 = H.spread(r35, r34);
              r26 = r15;
              if (r26 > r7) { block = 1084; continue; }
              r26 = {};
              block = 1100; continue;
            case 1084:
              handler = 1193;
              r27 = {blockedByCount: null};
              r28 = r15;
              r27.blockedByCount = r28;
              r26 = r27;
            case 1100:
              handler = 1193;
              r35 = r24;
              r34 = r26;
              r26 = H.spread(r35, r34);
              r26 = r14;
              if (r26 > r7) { block = 1121; continue; }
              r26 = {};
              block = 1137; continue;
            case 1121:
              handler = 1193;
              r27 = {writeScopeWarningCount: null};
              r28 = r14;
              r27.writeScopeWarningCount = r28;
              r26 = r27;
            case 1137:
              handler = 1193;
              r35 = r24;
              r34 = r26;
              r26 = H.spread(r35, r34);
              r24 = Reflect.apply(r25, r1, [r24]);
              r25 = r1.length;
              r24 = r20[8];
              if (r25 >= r24) { block = 1170; continue; }
              block = 650; continue;
            case 1170:
              handler = -1;
              r24 = r5;
              H.close(r24, false);
              block = 1200; continue;
            case 1178:
              handler = 1193;
              block = 650; continue;
            case 1183:
              handler = 1193;
              block = 650; continue;
            case 1188:
              handler = 1193;
              block = 650; continue;
            case 1193:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 1200:
              handler = -1;
              r0 = {enabled: null, members: null, tasks: null};
              r3 = r3.enabled;
              r3 = r3 === r4;
              r0.enabled = r3;
              r0.members = r2;
              r0.tasks = r1;
              return r0;
            case 1233:
              handler = -1;
              r0 = null;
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

  // F17903 · readCatalogMembers
  function make17903(env) {
    return H.capture(function readCatalogMembers(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r9 = arg2;
              r8 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r20 = r2;
              r1 = Reflect.construct(r1, []);
              r7 = H.isObject(r1) ? r1 : r2;
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = null;
              r4 = "running";
              r3 = "completed";
              r1 = "child";
            case 59:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r8) { block = 799; continue; }
              handler = 792;
              r11 = r13;
              if (!r13) { block = 787; continue; }
              r13 = r11;
              r13 = r13.kind;
              if (!(r13 === r1)) { block = 787; continue; }
              r16 = r12[10];
              r13 = r11;
              r14 = r13.id;
              r13 = r12[6];
              r13 = Reflect.apply(r16, r8, [r14, r13]);
              r10 = r13;
              if (!r13) { block = 782; continue; }
              r14 = r7.has;
              r13 = r10;
              r13 = Reflect.apply(r14, r7, [r13]);
              if (r13) { block = 782; continue; }
              r14 = r7.add;
              r13 = r10;
              r13 = Reflect.apply(r14, r7, [r13]);
              r13 = r11;
              r13 = r13.name;
              r14 = r12[9];
              r15 = Reflect.apply(r16, r8, [r13, r14]);
              if (r15) { block = 198; continue; }
              r13 = r11;
              r13 = r13.label;
              r15 = Reflect.apply(r16, r8, [r13, r14]);
            case 198:
              handler = 792;
              if (r15) { block = 204; continue; }
              r15 = r10;
            case 204:
              handler = 792;
              r14 = r0.push;
              r13 = {id: null, name: null, role: "teammate", status: null, mode: null};
              r16 = r10;
              r13.id = r16;
              r13.name = r15;
              r15 = r11;
              r16 = r15.activity;
              r15 = r3;
              if (!(r16 === r4)) { block = 249; continue; }
              r15 = r4;
            case 249:
              handler = 792;
              r13.status = r15;
              r15 = r11;
              r16 = r15.mode;
              r13.mode = r16;
              r15 = r15.label;
              if (r15) { block = 277; continue; }
              r15 = {};
              block = 298; continue;
            case 277:
              handler = 792;
              r16 = {title: null};
              r17 = r11;
              r17 = r17.label;
              r16.title = r17;
              r15 = r16;
            case 298:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r16 = r15.hasChildren;
              H.own(r13, "hasChildren", r16);
              r15 = r15.description;
              if (r15) { block = 335; continue; }
              r15 = {};
              block = 356; continue;
            case 335:
              handler = 792;
              r16 = {description: null};
              r17 = r11;
              r17 = r17.description;
              r16.description = r17;
              r15 = r16;
            case 356:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r15 = r15.parentId;
              if (r15) { block = 382; continue; }
              r15 = {};
              block = 404; continue;
            case 382:
              handler = 792;
              r16 = {parentId: null};
              r17 = r11;
              r17 = r17.parentId;
              r16.parentId = r17;
              r15 = r16;
            case 404:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r15 = r15.parentSessionId;
              if (r15) { block = 430; continue; }
              r15 = {};
              block = 452; continue;
            case 430:
              handler = 792;
              r16 = {parentSessionId: null};
              r17 = r11;
              r17 = r17.parentSessionId;
              r16.parentSessionId = r17;
              r15 = r16;
            case 452:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r15 = r15.path;
              if (r15) { block = 477; continue; }
              r15 = {};
              block = 498; continue;
            case 477:
              handler = 792;
              r16 = {path: null};
              r17 = r11;
              r17 = r17.path;
              r16.path = r17;
              r15 = r16;
            case 498:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r15 = r15.depth;
              if (r15 === r8) { block = 542; continue; }
              r15 = {depth: null};
              r16 = r11;
              r16 = r16.depth;
              r15.depth = r16;
              block = 544; continue;
            case 542:
              handler = 792;
              r15 = {};
            case 544:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r15 = r11;
              r15 = r15.targetAvailable;
              if (r15 === r8) { block = 588; continue; }
              r15 = {targetAvailable: null};
              r16 = r11;
              r16 = r16.targetAvailable;
              r15.targetAvailable = r16;
              block = 590; continue;
            case 588:
              handler = 792;
              r15 = {};
            case 590:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r9 == r5;
              r15 = void 0;
              if (r16) { block = 615; continue; }
              r15 = r9.rootSessionId;
            case 615:
              handler = 792;
              if (r15) { block = 622; continue; }
              r15 = {};
              block = 641; continue;
            case 622:
              handler = 792;
              r16 = {rootSessionId: null};
              r17 = r9.rootSessionId;
              r16.rootSessionId = r17;
              r15 = r16;
            case 641:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r9 == r5;
              r15 = void 0;
              if (r16) { block = 666; continue; }
              r15 = r9.rootAvailable;
            case 666:
              handler = 792;
              if (r15 === r8) { block = 688; continue; }
              r15 = {rootAvailable: null};
              r16 = r9.rootAvailable;
              r15.rootAvailable = r16;
              block = 690; continue;
            case 688:
              handler = 792;
              r15 = {};
            case 690:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r9 == r5;
              r15 = void 0;
              if (r16) { block = 715; continue; }
              r15 = r9.capabilities;
            case 715:
              handler = 792;
              if (r15) { block = 722; continue; }
              r15 = {};
              block = 741; continue;
            case 722:
              handler = 792;
              r16 = {capabilities: null};
              r17 = r9.capabilities;
              r16.capabilities = r17;
              r15 = r16;
            case 741:
              handler = 792;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r13 = Reflect.apply(r14, r0, [r13]);
              r14 = r0.length;
              r13 = r12[7];
              if (r14 >= r13) { block = 774; continue; }
              block = 59; continue;
            case 774:
              handler = -1;
              r13 = r2;
              H.close(r13, false);
              block = 799; continue;
            case 782:
              handler = 792;
              block = 59; continue;
            case 787:
              handler = 792;
              block = 59; continue;
            case 792:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 799:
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

  // F17904 · readListMembers
  function make17904(env) {
    return H.capture(function readListMembers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = "running";
              r1 = "completed";
            case 29:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 296; continue; }
              handler = 289;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r5;
              r12 = void 0;
              if (r11) { block = 74; continue; }
              r12 = r14;
            case 74:
              handler = 289;
              r8 = r12;
              r12 = void 0;
              if (r11) { block = 107; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r5;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 107; continue; }
              r12 = r14;
              r11 = r13;
            case 107:
              handler = 289;
              r7 = r12;
              if (r11) { block = 116; continue; }
              H.close(r10, false);
            case 116:
              handler = 289;
              r14 = r9[10];
              r11 = r8;
              r10 = r9[6];
              r10 = Reflect.apply(r14, r5, [r11, r10]);
              r6 = r10;
              if (r10) { block = 141; continue; }
              block = 29; continue;
            case 141:
              handler = 289;
              r11 = r0.push;
              r10 = {id: null, name: null, role: "teammate", status: null};
              r12 = r6;
              r10.id = r12;
              r12 = r7;
              r13 = r12.title;
              r12 = r9[9];
              r12 = Reflect.apply(r14, r5, [r13, r12]);
              if (r12) { block = 187; continue; }
              r12 = r6;
            case 187:
              handler = 289;
              r10.name = r12;
              r12 = r7;
              r13 = r12.running;
              r12 = r1;
              if (!r13) { block = 208; continue; }
              r12 = r3;
            case 208:
              handler = 289;
              r10.status = r12;
              r12 = r7;
              r12 = r12.endedAt;
              if (r12 === r5) { block = 246; continue; }
              r12 = {endedAt: null};
              r13 = r7;
              r13 = r13.endedAt;
              r12.endedAt = r13;
              block = 248; continue;
            case 246:
              handler = 289;
              r12 = {};
            case 248:
              handler = 289;
              r16 = r10;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r0.length;
              r10 = r9[7];
              if (r11 >= r10) { block = 281; continue; }
              block = 29; continue;
            case 281:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 296; continue;
            case 289:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 296:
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

  // F17905 · fillMemberTitles
  function make17905(env) {
    return H.capture(function fillMemberTitles(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make28334(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F17906 · teamHasContent
  function make17906(env) {
    return H.capture(function teamHasContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = arg1;
      r3 = null;
      r2 = r5 !== r3;
      if (r2) {
        r6 = r5.members;
        r6 = r6.length;
        r0 = 0;
        r1 = r6 > r0;
        if (!(r1)) {
          r6 = r5.tasks;
          r6 = r6.length;
          r1 = r6 > r0;
        }
        if (!(r1)) {
          r6 = r5.diagnostics;
          r4 = r6 == r3;
          r5 = void 0;
          if (!(r4)) {
            r5 = r6.length;
          }
          if (!(!(r5 == r3))) {
            r5 = 0;
          }
          r1 = r5 > r0;
        }
        r2 = r1;
      }
      return r2;
    }, env);
  }

  // F17907 · mergeMemberStatus
  function make17907(env) {
    return H.capture(function mergeMemberStatus(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = {};
      H.spread(value, arg1);
      const get_members = arg1.members;
      const get_map = get_members.map;
      const value2 = make28335(scope);
      const value3 = Reflect.apply(get_map, get_members, [value2]);
      H.own(value, "members", value3);
      return value;
    }, env);
  }

  // F17908 · teamMemberAddress
  function make17908(env) {
    return H.capture(function teamMemberAddress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.parentSessionId;
      if (!(r3)) {
        r3 = r4.parentId;
      }
      if (!(r3)) {
        r3 = arg2;
      }
      r2 = arg3;
      r1 = {parentSessionId: null, parentAvailable: null, mode: null, name: null};
      r1.parentSessionId = r3;
      r1.parentAvailable = r2;
      r2 = r4.mode;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "continuable";
      }
      r1.mode = r2;
      r2 = r4.name;
      r1.name = r2;
      r2 = r4.description;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {description: null};
        r5 = r4.description;
        r3.description = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.parentId;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {parentId: null};
        r5 = r4.parentId;
        r3.parentId = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.path;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {path: null};
        r5 = r4.path;
        r3.path = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.depth;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = {depth: null};
        r3 = r4.depth;
        r2.depth = r3;
      } else {
        r2 = {};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.targetAvailable;
      if (!(r2 === r0)) {
        r2 = {targetAvailable: null};
        r3 = r4.targetAvailable;
        r2.targetAvailable = r3;
      } else {
        r2 = {};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.rootSessionId;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {rootSessionId: null};
        r5 = r4.rootSessionId;
        r3.rootSessionId = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.rootAvailable;
      if (!(r2 === r0)) {
        r2 = {rootAvailable: null};
        r3 = r4.rootAvailable;
        r2.rootAvailable = r3;
      } else {
        r2 = {};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.capabilities;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {capabilities: null};
        r4 = r4.capabilities;
        r3.capabilities = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F17909 · sourceTeamText
  function make17909(env) {
    return H.capture(function sourceTeamText(arg1, arg2) {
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

  // F17910 · teamTitle
  function make17910(env) {
    return H.capture(function teamTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "chat.team.title";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F28326
  function make28326(env) {
    return H.capture(function fn28326(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = arg2;
      r5 = r2.role;
      r4 = r3.role;
      if (!(!(r5 === r4))) {
        r5 = r2.name;
        r4 = r5.localeCompare;
        r3 = r3.name;
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r3 = r2.role;
      r0 = 1;
      r2 = "lead";
      if (!(!(r3 === r2))) {
        r0 = -1;
      }
      return r0;
    }, env);
  }

  // F28327
  function make28327(env) {
    return H.capture(function fn28327(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r5 = r4.status;
      r6 = "in_progress";
      r2 = 0;
      if (!(r5 === r6)) {
        r5 = r4.status;
        r0 = 2;
        r4 = "pending";
        if (!(!(r5 === r4))) {
          r0 = 1;
        }
        r2 = r0;
      }
      r4 = arg2;
      r5 = r4.status;
      r1 = 0;
      if (!(r5 === r6)) {
        r5 = r4.status;
        r0 = 2;
        r4 = "pending";
        if (!(!(r5 === r4))) {
          r0 = 1;
        }
        r1 = r0;
      }
      r2 = r2 - r1;
      return r2;
    }, env);
  }

  // F28328
  function make28328(env) {
    return H.capture(function fn28328(arg1) {
      const get_status = arg1.status;
      return get_status !== "completed";
    }, env);
  }

  // F28329
  function make28329(env) {
    return H.capture(function fn28329(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.status;
      r3 = "running";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2.status;
        r2 = "provisioning";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F28330
  function make28330(env) {
    return H.capture(function fn28330(arg1) {
      const get_status = arg1.status;
      return get_status === "running";
    }, env);
  }

  // F28331
  function make28331(env) {
    return H.capture(function fn28331(arg1) {
      const get_status = arg1.status;
      return get_status === "provisioning";
    }, env);
  }

  // F28332
  function make28332(env) {
    return H.capture(function fn28332(arg1) {
      const get_status = arg1.status;
      return get_status === "failed";
    }, env);
  }

  // F28333
  function make28333(env) {
    return H.capture(function fn28333(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F28334
  function make28334(env) {
    return H.capture(function fn28334(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = env;
            r6 = r3[0];
            r5 = r6.get;
            r3 = r4.id;
            r3 = Reflect.apply(r5, r6, [r3]);
            r7 = r4.title;
            if (r7) { block = 142; continue; }
            r1 = null;
            r1 = r3 == r1;
            r8 = void 0;
            if (r1) { block = 49; continue; }
            r8 = r3.title;
          case 49:
            r5 = env.p;
            r1 = r5[9];
            r11 = "";
            r5 = r11;
            if (!(typeof r8 === "string")) { block = 139; continue; }
            r6 = r8.trim;
            r9 = Reflect.apply(r6, r8, []);
            r5 = r11;
            if (!r9) { block = 139; continue; }
            r8 = r9.length;
            r6 = r9;
            if (!(r8 > r1)) { block = 136; continue; }
            r8 = r9.slice;
            r0 = 0;
            r10 = Reflect.apply(r8, r9, [r0, r1]);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = "…";
            r6 = Reflect.apply(r9, r11, [r10, r8]);
          case 136:
            r5 = r6;
          case 139:
            r7 = r5;
          case 142:
            r1 = null;
            r2 = r3 == r1;
            r1 = void 0;
            r5 = void 0;
            if (r2) { block = 161; continue; }
            r5 = r3.endedAt;
          case 161:
            if (r7) { block = 170; continue; }
            if (!(r5 === r1)) { block = 170; continue; }
            return r4;
          case 170:
            r3 = {};
            r13 = r3;
            r12 = r4;
            r6 = H.spread(r13, r12);
            if (r7) { block = 189; continue; }
            r6 = {};
            block = 202; continue;
          case 189:
            r8 = {title: null};
            r8.title = r7;
            r6 = r8;
          case 202:
            r13 = r3;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r6 = r4.name;
            r4 = r4.id;
            if (!(r6 === r4)) { block = 229; continue; }
            if (r7) { block = 233; continue; }
          case 229:
            r4 = {};
            block = 246; continue;
          case 233:
            r6 = {name: null};
            r6.name = r7;
            r4 = r6;
          case 246:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            if (r5 === r1) { block = 272; continue; }
            r4 = {endedAt: null};
            r4.endedAt = r5;
            block = 274; continue;
          case 272:
            r4 = {};
          case 274:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            return r3;
        }
      }
    }, env);
  }

  // F28335
  function make28335(env) {
    return H.capture(function fn28335(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.status;
      r2 = "failed";
      if (!(r3 === r2)) {
        r3 = r1.status;
        r2 = "provisioning";
        if (!(r3 === r2)) {
          r2 = env;
          r4 = r2[0];
          r3 = r4.get;
          r2 = r1.id;
          r4 = Reflect.apply(r3, r4, [r2]);
          r2 = "inactive";
          if (!(r4 === r2)) {
            r0 = void 0;
            r2 = r1;
            if (!(r4 === r0)) {
              r3 = {};
              r7 = r3;
              r6 = r1;
              r5 = H.spread(r7, r6);
              H.own(r3, "status", r4);
              r2 = r3;
            }
            return r2;
          }
          r4 = r1.status;
          r3 = "running";
          r2 = r1;
          if (!(r4 === r3)) {
            r3 = {};
            r7 = r3;
            r6 = r1;
            r4 = H.spread(r7, r6);
            r4 = "completed";
            H.own(r3, "status", r4);
            r2 = r3;
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  return make2676(void 0);
};
