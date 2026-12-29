// Metro 2338 · stepActionKind
module.exports = function(H) {
  // F2339
  function make2339(env) {
    return H.capture(function module2338(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.stepActionKind = make16297(scope);
      exports.stepIsExpandable = make16298(void 0);
      exports.stepTitleKey = make16296(scope);
      const value2 = {read_image: "chat.tool.title.readImage", todo_write: "chat.tool.title.todoWrite", ask: "chat.tool.title.ask", create_goal: "chat.tool.title.createGoal", get_goal: "chat.tool.title.getGoal", update_goal: "chat.tool.title.updateGoal", schedule_create: "chat.tool.title.scheduleCreate", schedule_list: "chat.tool.title.scheduleList", schedule_delete: "chat.tool.title.scheduleDelete", schedule_update: "chat.tool.title.scheduleUpdate", workflow: "chat.tool.title.workflow", ralph: "chat.tool.title.ralph", session_search: "chat.tool.title.sessionSearch", session_trace: "chat.tool.title.sessionTrace", list_agents: "chat.tool.title.listAgents", send_message: "chat.tool.title.sendMessage", interrupt_agent: "chat.tool.title.interruptAgent", wait_agent: "chat.tool.title.waitAgent", job_list: "chat.tool.title.jobList", job_output: "chat.tool.title.jobOutput", job_kill: "chat.tool.title.jobKill", terminal_open: "chat.tool.title.terminalOpen", terminal_read: "chat.tool.title.terminalRead", terminal_list: "chat.tool.title.terminalList", terminal_signal: "chat.tool.title.terminalSignal", terminal_close: "chat.tool.title.terminalClose", lsp: "chat.tool.title.lsp"};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F16296 · stepTitleKey
  function make16296(env) {
    return H.capture(function stepTitleKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = r2.kind;
      r1 = "think";
      if (!(r3 === r1)) {
        r3 = env;
        r4 = r2.name;
        r0 = void 0;
        r1 = void 0;
        if (r4) {
          r5 = r3[2];
          r4 = r2.name;
          r1 = r5[r4];
        }
        if (!(r1)) {
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[0];
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.toolActionKind;
          r2 = r2.name;
          r4 = Reflect.apply(r3, r0, [r2]);
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r3 = r2.concat;
          r2 = "chat.tool.variant.";
          r2 = Reflect.apply(r3, r2, [r4]);
          return r2;
        }
        return r1;
      }
      r1 = "chat.think.title";
      return r1;
    }, env);
  }

  // F16297 · stepActionKind
  function make16297(env) {
    return H.capture(function stepActionKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.kind;
      r1 = "think";
      if (!(r3 === r1)) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.toolActionKind;
        r2 = r2.name;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F16298 · stepIsExpandable
  function make16298(env) {
    return H.capture(function stepIsExpandable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "think";
      if (!(r4 === r3)) {
        r3 = globalThis;
        r4 = H.globalValue("Boolean");
        r3 = r2.callId;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        if (!(r3)) {
          r4 = r2.seq;
          r3 = r4 !== r0;
        }
        if (!(r3)) {
          r4 = r2.resultSeq;
          r3 = r4 !== r0;
        }
        return r3;
      }
      r3 = r2.index;
      r1 = void 0;
      r0 = r3 !== r1;
      if (!(r0)) {
        r2 = r2.seq;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  return make2339(void 0);
};
