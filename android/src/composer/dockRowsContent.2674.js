// Metro 2674 · dockRowsContent
module.exports = function(H) {
  // F2675
  function make2675(env) {
    return H.capture(function module2674(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dockRowsContent = make17887(scope);
      exports.dockRowsHaveAny = make17888(void 0);
      return void 0;
    }, env);
  }

  // F17887 · dockRowsContent
  function make17887(env) {
    return H.capture(function dockRowsContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r3 = r5.todos;
      r4 = r5.goal;
      r10 = r5.jobs;
      r9 = r5.workflowRuns;
      r5 = r5.team;
      r6 = globalThis;
      r8 = H.globalValue("Boolean");
      r7 = r3;
      if (r7) {
        r3 = r3.length;
        r0 = 0;
        r7 = r3 > r0;
      }
      r3 = {todo: null, goal: null, jobs: null, workflow: null, team: null};
      r1 = void 0;
      r7 = Reflect.apply(r8, r1, [r7]);
      r3.todo = r7;
      r7 = H.globalValue("Boolean");
      r6 = r4;
      if (r6) {
        r8 = r4.phase;
        r4 = "complete";
        r6 = r8 !== r4;
      }
      r4 = env;
      r6 = Reflect.apply(r7, r1, [r6]);
      r3.goal = r6;
      r8 = r10.some;
      r6 = r4[0];
      r4 = r4[1];
      r7 = r4[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.isLiveJob;
      r7 = Reflect.apply(r8, r10, [r7]);
      r3.jobs = r7;
      r8 = r9.some;
      r7 = r4[1];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.workflowHasContent;
      r7 = Reflect.apply(r8, r9, [r7]);
      r3.workflow = r7;
      r4 = r4[2];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.teamHasContent;
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = null;
      }
      r4 = Reflect.apply(r4, r1, [r5]);
      r3.team = r4;
      return r3;
    }, env);
  }

  // F17888 · dockRowsHaveAny
  function make17888(env) {
    return H.capture(function dockRowsHaveAny(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = r1.todo;
      if (!(r0)) {
        r0 = r1.goal;
      }
      if (!(r0)) {
        r0 = r1.jobs;
      }
      if (!(r0)) {
        r0 = r1.workflow;
      }
      if (!(r0)) {
        r0 = r1.team;
      }
      return r0;
    }, env);
  }

  return make2675(void 0);
};
