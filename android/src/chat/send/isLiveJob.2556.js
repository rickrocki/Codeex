// Metro 2556 · isLiveJob
module.exports = function(H) {
  // F2557
  function make2557(env) {
    return H.capture(function module2556(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isLiveJob = make17404(void 0);
      scope[7] = fn_isLiveJob;
      scope[8] = make17413(scope);
      const fn_readJobList = make17414(scope);
      scope[9] = fn_readJobList;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.JOB_LIST_MAX = void 0;
      exports.JOB_LIST_TITLE = void 0;
      exports.JOB_LIST_TITLE_KEY = void 0;
      exports.JOB_STATUS_KEYS = void 0;
      exports.JOB_STATUS_LABELS = void 0;
      exports.formatJobDuration = make17407(scope);
      exports.isLiveJob = fn_isLiveJob;
      exports.jobDotState = make17405(void 0);
      exports.jobDurationTitle = make17409(scope);
      exports.jobElapsedMs = make17408(void 0);
      exports.jobListTitle = void 0;
      exports.jobRowDetail = make17410(scope);
      exports.jobStatusLabel = make17406(scope);
      exports.jobsSummary = make17411(scope);
      exports.mergeJobFrame = make17416(scope);
      exports.orderJobs = make17412(void 0);
      exports.readJobList = fn_readJobList;
      exports.sameJobFrames = make17415(void 0);
      exports.sourceJobsText = void 0;
      const fn_sourceJobsText = make17417(scope);
      scope[2] = fn_sourceJobsText;
      exports.sourceJobsText = fn_sourceJobsText;
      exports.JOB_LIST_MAX = 50;
      scope[3] = 50;
      exports.JOB_LIST_TITLE_KEY = "chat.jobs.title";
      scope[4] = "chat.jobs.title";
      const value2 = {running: "chat.jobs.status.running", stopping: "chat.jobs.status.stopping", completed: "chat.jobs.status.completed", killed: "chat.jobs.status.killed", failed: "chat.jobs.status.failed"};
      exports.JOB_STATUS_KEYS = value2;
      scope[5] = value2;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_translate = imported.translate;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const get_MESSAGES = imported2.MESSAGES;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_SOURCE_LANGUAGE = imported3.SOURCE_LANGUAGE;
      const value6 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "chat.jobs.title", void 0);
      exports.JOB_LIST_TITLE = value6;
      const value7 = {running: null, stopping: null, completed: null, killed: null, failed: null};
      const get_running = value2.running;
      const value8 = dependencies[0];
      const imported4 = metroRequire(value8);
      const get_translate2 = imported4.translate;
      const value9 = dependencies[1];
      const imported5 = metroRequire(value9);
      const get_MESSAGES2 = imported5.MESSAGES;
      const value10 = dependencies[2];
      const imported6 = metroRequire(value10);
      const get_SOURCE_LANGUAGE2 = imported6.SOURCE_LANGUAGE;
      const value11 = get_translate2(get_MESSAGES2, get_SOURCE_LANGUAGE2, get_running, void 0);
      value7.running = value11;
      const get_stopping = value2.stopping;
      const value12 = dependencies[0];
      const imported7 = metroRequire(value12);
      const get_translate3 = imported7.translate;
      const value13 = dependencies[1];
      const imported8 = metroRequire(value13);
      const get_MESSAGES3 = imported8.MESSAGES;
      const value14 = dependencies[2];
      const imported9 = metroRequire(value14);
      const get_SOURCE_LANGUAGE3 = imported9.SOURCE_LANGUAGE;
      const value15 = get_translate3(get_MESSAGES3, get_SOURCE_LANGUAGE3, get_stopping, void 0);
      value7.stopping = value15;
      const get_completed = value2.completed;
      const value16 = dependencies[0];
      const imported10 = metroRequire(value16);
      const get_translate4 = imported10.translate;
      const value17 = dependencies[1];
      const imported11 = metroRequire(value17);
      const get_MESSAGES4 = imported11.MESSAGES;
      const value18 = dependencies[2];
      const imported12 = metroRequire(value18);
      const get_SOURCE_LANGUAGE4 = imported12.SOURCE_LANGUAGE;
      const value19 = get_translate4(get_MESSAGES4, get_SOURCE_LANGUAGE4, get_completed, void 0);
      value7.completed = value19;
      const get_killed = value2.killed;
      const value20 = dependencies[0];
      const imported13 = metroRequire(value20);
      const get_translate5 = imported13.translate;
      const value21 = dependencies[1];
      const imported14 = metroRequire(value21);
      const get_MESSAGES5 = imported14.MESSAGES;
      const value22 = dependencies[2];
      const imported15 = metroRequire(value22);
      const get_SOURCE_LANGUAGE5 = imported15.SOURCE_LANGUAGE;
      const value23 = get_translate5(get_MESSAGES5, get_SOURCE_LANGUAGE5, get_killed, void 0);
      value7.killed = value23;
      const get_failed = value2.failed;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_translate6 = imported16.translate;
      const value25 = dependencies[1];
      const imported17 = metroRequire(value25);
      const get_MESSAGES6 = imported17.MESSAGES;
      const value26 = dependencies[2];
      const imported18 = metroRequire(value26);
      const get_SOURCE_LANGUAGE6 = imported18.SOURCE_LANGUAGE;
      const value27 = get_translate6(get_MESSAGES6, get_SOURCE_LANGUAGE6, get_failed, void 0);
      value7.failed = value27;
      exports.JOB_STATUS_LABELS = value7;
      exports.jobListTitle = make17418(scope);
      const value28 = ["running", "stopping", "completed", "killed", "failed"];
      scope[6] = value28;
      return void 0;
    }, env);
  }

  // F17404 · isLiveJob
  function make17404(env) {
    return H.capture(function isLiveJob(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.status;
      r3 = "running";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2.status;
        r2 = "stopping";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F17405 · jobDotState
  function make17405(env) {
    return H.capture(function jobDotState(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "running";
      if (!(r0 === r1)) {
        r0 = "stopping";
        if (!(r0 === r1)) {
          r0 = "completed";
          if (!(r0 === r1)) {
            r0 = "killed";
            if (!(r0 === r1)) {
              r0 = "failed";
              if (!(r0 === r1)) {
                r0 = "warning";
                return r0;
              }
              r0 = "error";
              return r0;
            }
            r0 = "warning";
            return r0;
          }
          r0 = "done";
          return r0;
        }
        r0 = "warning";
        return r0;
      }
      r0 = "ongoing";
      return r0;
    }, env);
  }

  // F17406 · jobStatusLabel
  function make17406(env) {
    return H.capture(function jobStatusLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[2];
      }
      r2 = arg1;
      r1 = r1[5];
      r1 = r1[r2];
      if (!(r1 === r0)) {
        r1 = Reflect.apply(r3, r0, [r1]);
      } else {
        r2 = "chat.jobs.status.unknown";
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F17407 · formatJobDuration
  function make17407(env) {
    return H.capture(function formatJobDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arguments[1];
      r4 = void 0;
      if (!(!(r7 === r4))) {
        r5 = env;
        r7 = r5[2];
      }
      r11 = arg1;
      r5 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r10 = H.globalValue("Math");
      r6 = r10.floor;
      r0 = 1000;
      r0 = r11 / r0;
      r6 = Reflect.apply(r6, r10, [r0]);
      r2 = 0;
      r8 = Reflect.apply(r8, r9, [r2, r6]);
      r0 = 60;
      r3 = r8 % r0;
      r9 = H.globalValue("Math");
      r6 = r9.floor;
      r1 = r8 / r0;
      r6 = Reflect.apply(r6, r9, [r1]);
      r0 = r6 % r0;
      r6 = H.globalValue("Math");
      r5 = r6.floor;
      r1 = 3600;
      r1 = r8 / r1;
      r5 = Reflect.apply(r5, r6, [r1]);
      if (!(r5 > r2)) {
        if (!(r2 < r0)) {
          r8 = {seconds: null};
          r8.seconds = r3;
          r6 = "chat.jobs.unit.seconds";
          r6 = Reflect.apply(r7, r4, [r6, r8]);
          return r6;
        }
        r8 = {minutes: null, seconds: null};
        r8.minutes = r0;
        r8.seconds = r3;
        r6 = "chat.jobs.unit.minutes";
        r6 = Reflect.apply(r7, r4, [r6, r8]);
        return r6;
      }
      r6 = {hours: null, minutes: null};
      r6.hours = r5;
      r6.minutes = r0;
      r5 = "chat.jobs.unit.hours";
      r5 = Reflect.apply(r7, r4, [r5, r6]);
      return r5;
    }, env);
  }

  // F17408 · jobElapsedMs
  function make17408(env) {
    return H.capture(function jobElapsedMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r5 = r3.status;
      r4 = "running";
      r1 = r5 === r4;
      if (!(r1)) {
        r5 = r3.status;
        r4 = "stopping";
        r1 = r5 === r4;
      }
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      if (!(r1)) {
        r7 = r3.finishedAt;
        r1 = null;
        if (!(!(r7 == r1))) {
          r7 = r3.startedAt;
        }
        r6 = r3.startedAt;
        r6 = r7 - r6;
        r0 = 0;
        r6 = Reflect.apply(r4, r5, [r0, r6]);
        return r6;
      }
      r6 = arg2;
      r3 = r3.startedAt;
      r3 = r6 - r3;
      r0 = 0;
      r3 = Reflect.apply(r4, r5, [r0, r3]);
      return r3;
    }, env);
  }

  // F17409 · jobDurationTitle
  function make17409(env) {
    return H.capture(function jobDurationTitle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arguments[2];
            r5 = void 0;
            if (!(r9 === r5)) { block = 16; continue; }
            r9 = r10[2];
          case 16:
            r7 = arg1;
            r8 = r7.status;
            r11 = "running";
            r4 = r8 === r11;
            if (r4) { block = 48; continue; }
            r12 = r7.status;
            r8 = "stopping";
            r4 = r12 === r8;
          case 48:
            r8 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            if (r4) { block = 102; continue; }
            r15 = r7.finishedAt;
            r4 = null;
            if (!(r15 == r4)) { block = 82; continue; }
            r15 = r7.startedAt;
          case 82:
            r12 = r7.startedAt;
            r12 = r15 - r12;
            r0 = 0;
            r16 = Reflect.apply(r13, r14, [r0, r12]);
            block = 123; continue;
          case 102:
            r15 = arg2;
            r12 = r7.startedAt;
            r12 = r15 - r12;
            r0 = 0;
            r16 = Reflect.apply(r13, r14, [r0, r12]);
          case 123:
            r13 = r9;
            if (!(r13 === r5)) { block = 134; continue; }
            r13 = r10[2];
          case 134:
            r14 = H.globalValue("Math");
            r12 = r14.max;
            r15 = H.globalValue("Math");
            r10 = r15.floor;
            r0 = 1000;
            r0 = r16 / r0;
            r10 = Reflect.apply(r10, r15, [r0]);
            r2 = 0;
            r12 = Reflect.apply(r12, r14, [r2, r10]);
            r0 = 60;
            r3 = r12 % r0;
            r14 = H.globalValue("Math");
            r10 = r14.floor;
            r1 = r12 / r0;
            r10 = Reflect.apply(r10, r14, [r1]);
            r0 = r10 % r0;
            r10 = H.globalValue("Math");
            r8 = r10.floor;
            r1 = 3600;
            r1 = r12 / r1;
            r8 = Reflect.apply(r8, r10, [r1]);
            if (r8 > r2) { block = 292; continue; }
            if (r2 < r0) { block = 266; continue; }
            r12 = {seconds: null};
            r12.seconds = r3;
            r10 = "chat.jobs.unit.seconds";
            r10 = Reflect.apply(r13, r5, [r10, r12]);
            block = 316; continue;
          case 266:
            r14 = {minutes: null, seconds: null};
            r14.minutes = r0;
            r14.seconds = r3;
            r12 = "chat.jobs.unit.minutes";
            r10 = Reflect.apply(r13, r5, [r12, r14]);
            block = 316; continue;
          case 292:
            r12 = {hours: null, minutes: null};
            r12.hours = r8;
            r12.minutes = r0;
            r8 = "chat.jobs.unit.hours";
            r10 = Reflect.apply(r13, r5, [r8, r12]);
          case 316:
            r8 = r7.status;
            r4 = r8 === r11;
            if (r4) { block = 341; continue; }
            r8 = r7.status;
            r7 = "stopping";
            r4 = r8 === r7;
          case 341:
            r8 = "chat.jobs.duration.done";
            if (!r4) { block = 352; continue; }
            r8 = "chat.jobs.duration.live";
          case 352:
            r7 = {duration: null};
            r7.duration = r10;
            r7 = Reflect.apply(r9, r5, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F17410 · jobRowDetail
  function make17410(env) {
    return H.capture(function jobRowDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[2];
      }
      r3 = arg1;
      r5 = r3.detail;
      r1 = "";
      if (!(!(typeof r5 === "string"))) {
        r6 = r3.detail;
        r5 = r6.trim;
        r1 = Reflect.apply(r5, r6, []);
      }
      if (!(r1)) {
        r3 = r3.status;
        if (!(!(r4 === r0))) {
          r4 = r2[2];
        }
        r2 = r2[5];
        r2 = r2[r3];
        if (!(r2 === r0)) {
          r2 = Reflect.apply(r4, r0, [r2]);
        } else {
          r3 = "chat.jobs.status.unknown";
          r2 = Reflect.apply(r4, r0, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17411 · jobsSummary
  function make17411(env) {
    return H.capture(function jobsSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r2[2];
      }
      r3 = arg1;
      r5 = r3.filter;
      r2 = r2[7];
      r2 = Reflect.apply(r5, r3, [r2]);
      r2 = r2.length;
      r0 = 0;
      if (!(r2 > r0)) {
        r5 = r3.length;
        if (!(r5 === r0)) {
          r5 = {count: null};
          r3 = r3.length;
          r5.count = r3;
          r3 = "chat.jobs.summary.settled";
          r3 = Reflect.apply(r4, r1, [r3, r5]);
          return r3;
        }
        r3 = "chat.jobs.summary.none";
        r3 = Reflect.apply(r4, r1, [r3]);
        return r3;
      }
      r3 = {count: null};
      r3.count = r2;
      r2 = "chat.jobs.summary.running";
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      return r2;
    }, env);
  }

  // F17412 · orderJobs
  function make17412(env) {
    return H.capture(function orderJobs(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make27850(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F17413 · readJob
  function make17413(env) {
    return H.capture(function readJob(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 428; continue; }
            if (!(typeof r3 === "object")) { block = 428; continue; }
            r11 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 428; continue; }
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r3.id;
            r8 = "";
            r10 = r8;
            if (!(typeof r5 === "string")) { block = 85; continue; }
            r6 = r3.id;
            r5 = r6.trim;
            r10 = Reflect.apply(r5, r6, []);
          case 85:
            r5 = r3.kind;
            r9 = r8;
            if (!(typeof r5 === "string")) { block = 115; continue; }
            r6 = r3.kind;
            r5 = r6.trim;
            r9 = Reflect.apply(r5, r6, []);
          case 115:
            r5 = r3.label;
            if (!(typeof r5 === "string")) { block = 142; continue; }
            r6 = r3.label;
            r5 = r6.trim;
            r8 = Reflect.apply(r5, r6, []);
          case 142:
            if (!r10) { block = 151; continue; }
            if (!r9) { block = 151; continue; }
            if (r8) { block = 155; continue; }
          case 151:
            r1 = null;
            return r1;
          case 155:
            r5 = env;
            r6 = r5[6];
            r5 = r6.find;
            r4 = make27851(r4);
            r7 = Reflect.apply(r5, r6, [r4]);
            if (r7) { block = 184; continue; }
            r1 = null;
            return r1;
          case 184:
            r4 = r3.startedAt;
            if (!(typeof r4 === "number")) { block = 424; continue; }
            r6 = H.globalValue("Number");
            r5 = r6.isSafeInteger;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (!r5) { block = 424; continue; }
            r0 = 0;
            if (r4 < r0) { block = 424; continue; }
            r5 = r3.detail;
            r1 = void 0;
            r6 = void 0;
            if (!(typeof r5 === "string")) { block = 271; continue; }
            r12 = r3.detail;
            r5 = r12.trim;
            r5 = Reflect.apply(r5, r12, []);
            r6 = void 0;
            if (!r5) { block = 271; continue; }
            r6 = r3.detail;
          case 271:
            r12 = r3.finishedAt;
            r5 = void 0;
            if (!(typeof r12 === "number")) { block = 336; continue; }
            r13 = H.globalValue("Number");
            r12 = r13.isSafeInteger;
            r11 = r3.finishedAt;
            r11 = Reflect.apply(r12, r13, [r11]);
            r5 = void 0;
            if (!r11) { block = 336; continue; }
            r11 = r3.finishedAt;
            r2 = r11 >= r0;
            r5 = void 0;
            if (!r2) { block = 336; continue; }
            r5 = r3.finishedAt;
          case 336:
            r3 = {id: null, kind: null, label: null, status: null, startedAt: null};
            r3.id = r10;
            r3.kind = r9;
            r3.label = r8;
            r3.status = r7;
            r3.startedAt = r4;
            if (r6 === r1) { block = 382; continue; }
            r4 = {detail: null};
            r4.detail = r6;
            block = 384; continue;
          case 382:
            r4 = {};
          case 384:
            r15 = r3;
            r14 = r4;
            r4 = H.spread(r15, r14);
            if (r5 === r1) { block = 410; continue; }
            r4 = {finishedAt: null};
            r4.finishedAt = r5;
            block = 412; continue;
          case 410:
            r4 = {};
          case 412:
            r15 = r3;
            r14 = r4;
            r4 = H.spread(r15, r14);
            return r3;
          case 424:
            r1 = null;
            return r1;
          case 428:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F17414 · readJobList
  function make17414(env) {
    return H.capture(function readJobList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r7]);
              r0 = [];
              if (r2) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r11 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r7;
              r2 = H.begin(r1);
            case 64:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 174; continue; }
              handler = 167;
              r7 = r6[8];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (!r7) { block = 165; continue; }
              r8 = r3.has;
              r7 = r5;
              r7 = r7.id;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 165; continue; }
              r9 = r3.add;
              r8 = r5;
              r7 = r8.id;
              r7 = Reflect.apply(r9, r3, [r7]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              r8 = r0.length;
              r7 = r6[3];
              if (r8 >= r7) { block = 157; continue; }
              block = 64; continue;
            case 157:
              handler = -1;
              r7 = r2;
              H.close(r7, false);
              block = 174; continue;
            case 165:
              handler = 167;
              block = 64; continue;
            case 167:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 174:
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

  // F17415 · sameJobFrames
  function make17415(env) {
    return H.capture(function sameJobFrames(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = arg2;
            if (r6 === r5) { block = 195; continue; }
            r7 = r6.length;
            r4 = r5.length;
            if (!(r7 === r4)) { block = 191; continue; }
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 187; continue; }
          case 50:
            r7 = r6[r0];
            r4 = r5[r0];
            r1 = r0;
            if (r7 === r4) { block = 171; continue; }
            r9 = r7.id;
            r8 = r4.id;
            if (!(r9 === r8)) { block = 167; continue; }
            r9 = r7.kind;
            r8 = r4.kind;
            if (!(r9 === r8)) { block = 167; continue; }
            r9 = r7.label;
            r8 = r4.label;
            if (!(r9 === r8)) { block = 167; continue; }
            r9 = r7.status;
            r8 = r4.status;
            if (!(r9 === r8)) { block = 167; continue; }
            r9 = r7.startedAt;
            r8 = r4.startedAt;
            if (!(r9 === r8)) { block = 167; continue; }
            r9 = r7.detail;
            r8 = r4.detail;
            if (!(r9 === r8)) { block = 167; continue; }
            r7 = r7.finishedAt;
            r4 = r4.finishedAt;
            if (r7 === r4) { block = 171; continue; }
          case 167:
            r3 = false;
            return r3;
          case 171:
            r0 = r1 + r2;
            r4 = r6.length;
            if (r0 < r4) { block = 50; continue; }
          case 187:
            r3 = true;
            return r3;
          case 191:
            r3 = false;
            return r3;
          case 195:
            r3 = true;
            return r3;
        }
      }
    }, env);
  }

  // F17416 · mergeJobFrame
  function make17416(env) {
    return H.capture(function mergeJobFrame(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = env;
            r9 = r7[9];
            r3 = void 0;
            r7 = arg2;
            r7 = Reflect.apply(r9, r3, [r7]);
            r3 = true;
            if (r8 === r7) { block = 228; continue; }
            r10 = r8.length;
            r9 = r7.length;
            r3 = false;
            if (!(r10 === r9)) { block = 228; continue; }
            r9 = r8.length;
            r0 = 0;
            r6 = r0 < r9;
            r2 = 1;
            r3 = true;
            if (!r6) { block = 228; continue; }
          case 70:
            r10 = r8[r0];
            r9 = r7[r0];
            r1 = r0;
            if (r10 === r9) { block = 204; continue; }
            r12 = r10.id;
            r11 = r9.id;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r12 = r10.kind;
            r11 = r9.kind;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r12 = r10.label;
            r11 = r9.label;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r12 = r10.status;
            r11 = r9.status;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r12 = r10.startedAt;
            r11 = r9.startedAt;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r12 = r10.detail;
            r11 = r9.detail;
            r3 = false;
            if (!(r12 === r11)) { block = 228; continue; }
            r10 = r10.finishedAt;
            r9 = r9.finishedAt;
            r3 = false;
            if (!(r10 === r9)) { block = 228; continue; }
          case 204:
            r1 = r1 + r2;
            r9 = r8.length;
            r6 = r1 < r9;
            r0 = r1;
            r3 = true;
            if (r6) { block = 70; continue; }
          case 228:
            if (!r3) { block = 234; continue; }
            r7 = r8;
          case 234:
            return r7;
        }
      }
    }, env);
  }

  // F17417 · sourceJobsText
  function make17417(env) {
    return H.capture(function sourceJobsText(arg1, arg2) {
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

  // F17418 · jobListTitle
  function make17418(env) {
    return H.capture(function jobListTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r1 = r1[4];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F27850
  function make27850(env) {
    return H.capture(function fn27850(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r6 = arg1;
      r5 = r6.status;
      r8 = "running";
      r3 = r5 === r8;
      if (!(r3)) {
        r7 = r6.status;
        r5 = "stopping";
        r3 = r7 === r5;
      }
      r5 = arg2;
      r7 = r5.status;
      r2 = r7 === r8;
      if (!(r2)) {
        r8 = r5.status;
        r7 = "stopping";
        r2 = r8 === r7;
      }
      if (!(!(r3 === r2))) {
        if (!(r3)) {
          r8 = r5.finishedAt;
          r2 = null;
          if (!(!(r8 == r2))) {
            r8 = r5.startedAt;
          }
          r7 = r6.finishedAt;
          if (!(!(r7 == r2))) {
            r7 = r6.startedAt;
          }
          r7 = r8 - r7;
          r0 = 0;
          if (!(!(r7 === r0))) {
            r9 = r6.startedAt;
            r8 = r5.startedAt;
            r7 = r9 - r8;
          }
          return r7;
        }
        r6 = r6.startedAt;
        r5 = r5.startedAt;
        r5 = r6 - r5;
        return r5;
      }
      r0 = 1;
      if (r3) {
        r0 = -1;
      }
      return r0;
    }, env);
  }

  // F27851
  function make27851(env) {
    return H.capture(function fn27851(arg1) {
      const value = env[0];
      const get_status = value.status;
      return arg1 === get_status;
    }, env);
  }

  return make2557(void 0);
};
