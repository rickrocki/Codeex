// Metro 2161 · SessionWarmer
module.exports = function(H) {
  // F2162
  function make2162(env) {
    return H.capture(function module2161(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r3, r6, r5]);
      r1 = void 0;
      r3.SessionWarmer = r1;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[2] = r2;
      r0 = 800;
      r4[3] = r0;
      r0 = 3;
      r4[4] = r0;
      r2 = make15239(r1);
      r4[5] = r2;
      r2 = make15240(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "prefetchRecent";
      r5 = make15241(r4);
      H.own(r6, r7, r5, false);
      r7 = "runPrefetchRound";
      r5 = make15242(r4);
      H.own(r6, r7, r5, false);
      r7 = "yieldToBusyLink";
      r5 = make15243(r4);
      H.own(r6, r7, r5, false);
      r7 = "hotSessionIds";
      r5 = make15244(r4);
      H.own(r6, r7, r5, false);
      r7 = "prefetchConversation";
      r5 = make15245(r4);
      H.own(r6, r7, r5, false);
      r7 = "noteSessionActivity";
      r5 = make15246(r1);
      H.own(r6, r7, r5, false);
      r7 = "scheduleActivityFlush";
      r5 = make15247(r4);
      H.own(r6, r7, r5, false);
      r7 = "flushSessionActivity";
      r5 = make15248(r4);
      H.own(r6, r7, r5, false);
      r7 = "latestWindow";
      r5 = make15249(r4);
      H.own(r6, r7, r5, false);
      r5 = "refreshSessionActivity";
      r4 = make15250(r4);
      H.own(r6, r5, r4, false);
      r5 = "forgetSession";
      r4 = make15251(r1);
      H.own(r6, r5, r4, false);
      r5 = "clearSessionActivity";
      r4 = make15252(r1);
      H.own(r6, r5, r4, false);
      r3.SessionWarmer = r2;
      return r1;
    }, env);
  }

  // F15239 · delay
  function make15239(env) {
    return H.capture(function delay(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make25838(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F15240 · SessionWarmer
  function make15240(env) {
    return H.capture(function SessionWarmer(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({prefetchInFlight: null, prefetchFailed: null, prefetchRound: null, prefetchCooldownUntil: 0, prefetchFailedRounds: 0, activitySeenAt: null, prefetchFailureStreak: 0, activityFailureStreak: 0, activityPending: null, activityInFlight: null, activityTimer: null}, get_prototype);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.prefetchInFlight = value3;
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.prefetchFailed = value5;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      value.activitySeenAt = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      value.activityPending = value9;
      const global_Set3 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      value.activityInFlight = value11;
      value.api = arg1;
      value.facts = arg2;
      return value;
    }, env);
  }

  // F15241 · prefetchRecent
  function make15241(env) {
    return H.capture(function prefetchRecent(arg1) {
      "use strict";
      if (require('../pilotSync').enabled(this.api.session)) return Promise.resolve();
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25839(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15242 · runPrefetchRound
  function make15242(env) {
    return H.capture(function runPrefetchRound(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25840(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15243 · yieldToBusyLink
  function make15243(env) {
    return H.capture(function yieldToBusyLink() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25841(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15244 · hotSessionIds
  function make15244(env) {
    return H.capture(function hotSessionIds() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = this;
              r7 = env;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r3 = Reflect.apply(r1, r2, []);
              r0 = H.globalValue("Set");
              r1 = void 0;
              r15 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r9 = r8.activitySeenAt;
              r1 = r9;
              r2 = H.begin(r1);
            case 62:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 229; continue; }
              handler = 222;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r4;
              r11 = void 0;
              if (r10) { block = 107; continue; }
              r11 = r13;
            case 107:
              handler = 222;
              r6 = r11;
              r11 = void 0;
              if (r10) { block = 140; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r4;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 140; continue; }
              r11 = r13;
              r10 = r12;
            case 140:
              handler = 222;
              r5 = r11;
              if (r10) { block = 149; continue; }
              H.close(r9, false);
            case 149:
              handler = 222;
              r9 = r5;
              r10 = r3 - r9;
              r11 = r7[0];
              r9 = r7[1];
              r9 = r9[4];
              r9 = Reflect.apply(r11, r4, [r9]);
              r9 = r9.SESSION_ACTIVITY_HOT_MS;
              if (r10 <= r9) { block = 204; continue; }
              r11 = r8.activitySeenAt;
              r10 = r11.delete;
              r9 = r6;
              r9 = Reflect.apply(r10, r11, [r9]);
              block = 217; continue;
            case 204:
              handler = 222;
              r10 = r0.add;
              r9 = r6;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 217:
              handler = 222;
              block = 62; continue;
            case 222:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 229:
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

  // F15245 · prefetchConversation
  function make15245(env) {
    return H.capture(function prefetchConversation(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25842(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15246 · noteSessionActivity
  function make15246(env) {
    return H.capture(function noteSessionActivity(arg1, arg2) {
      "use strict";
      if (require('../pilotSync').enabled(this.api.session)) return;
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r6 = arg1;
            r4[0] = r6;
            if (!(typeof r6 === "string")) { block = 232; continue; }
            r2 = r6.length;
            r0 = 0;
            if (r2 === r0) { block = 232; continue; }
            r5 = arg2;
            if (!(typeof r5 === "number")) { block = 228; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Number");
            r3 = r7.isFinite;
            r3 = Reflect.apply(r3, r7, [r5]);
            if (!r3) { block = 228; continue; }
            if (r5 <= r0) { block = 228; continue; }
            r3 = this;
            r8 = r3.facts;
            r7 = r8.archived;
            r7 = Reflect.apply(r7, r8, [r6]);
            if (r7) { block = 224; continue; }
            r8 = r3.facts;
            r7 = r8.items;
            r8 = Reflect.apply(r7, r8, []);
            r7 = r8.some;
            r4 = make25843(r4);
            r4 = Reflect.apply(r7, r8, [r4]);
            r1 = void 0;
            if (r4) { block = 137; continue; }
            return r1;
          case 137:
            r7 = r3.activityPending;
            r4 = r7.get;
            r4 = Reflect.apply(r4, r7, [r6]);
            if (r4 === r1) { block = 161; continue; }
            if (r4 >= r5) { block = 222; continue; }
          case 161:
            r7 = r3.activitySeenAt;
            r4 = r7.set;
            r8 = H.globalValue("Date");
            r2 = r8.now;
            r2 = Reflect.apply(r2, r8, []);
            r2 = Reflect.apply(r4, r7, [r6, r2]);
            r4 = r3.activityPending;
            r2 = r4.set;
            r2 = Reflect.apply(r2, r4, [r6, r5]);
            r2 = r3.scheduleActivityFlush;
            r2 = Reflect.apply(r2, r3, []);
            return r1;
          case 222:
            return r1;
          case 224:
            r1 = void 0;
            return r1;
          case 228:
            r1 = void 0;
            return r1;
          case 232:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F15247 · scheduleActivityFlush
  function make15247(env) {
    return H.capture(function scheduleActivityFlush() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r1 = H.scope(null);
      r1[0] = r2;
      r3 = r2.activityTimer;
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = env;
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[4];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.SESSION_ACTIVITY_DEBOUNCE_MS;
        r1 = make25844(r1);
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2.activityTimer = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15248 · flushSessionActivity
  function make15248(env) {
    return H.capture(function flushSessionActivity() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25845(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15249 · latestWindow
  function make15249(env) {
    return H.capture(function latestWindow(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25846(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15250 · refreshSessionActivity
  function make15250(env) {
    return H.capture(function refreshSessionActivity(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25847(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15251 · forgetSession
  function make15251(env) {
    return H.capture(function forgetSession(arg1) {
      "use strict";
      const get_activityPending = this.activityPending;
      const get_delete = get_activityPending.delete;
      Reflect.apply(get_delete, get_activityPending, [arg1]);
      const get_activitySeenAt = this.activitySeenAt;
      const get_delete2 = get_activitySeenAt.delete;
      Reflect.apply(get_delete2, get_activitySeenAt, [arg1]);
      return void 0;
    }, env);
  }

  // F15252 · clearSessionActivity
  function make15252(env) {
    return H.capture(function clearSessionActivity() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.activityTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.activityTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.activityTimer = r1;
      }
      r4 = r2.activityPending;
      r3 = r4.clear;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2.activitySeenAt;
      r2 = r3.clear;
      r2 = Reflect.apply(r2, r3, []);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25838
  function make25838(env) {
    return H.capture(function fn25838(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      return global_setTimeout(arg1, value);
    }, env);
  }

  // F25839
  function make25839(env) {
    return H.capture(function fn25839() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make33408(scope));
    }, env);
  }

  // F25840
  function make25840(env) {
    return H.capture(function fn25840() {
      "use strict";
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make33409(scope));
    }, env);
  }

  // F25841
  function make25841(env) {
    return H.capture(function fn25841() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33410(scope));
    }, env);
  }

  // F25842
  function make25842(env) {
    return H.capture(function fn25842() {
      "use strict";
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33411(scope));
    }, env);
  }

  // F25843
  function make25843(env) {
    return H.capture(function fn25843(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F25844
  function make25844(env) {
    return H.capture(function fn25844() {
      "use strict";
      const value = env[0];
      value.activityTimer = null;
      const get_flushSessionActivity = value.flushSessionActivity;
      Reflect.apply(get_flushSessionActivity, value, []);
      return void 0;
    }, env);
  }

  // F25845
  function make25845(env) {
    return H.capture(function fn25845() {
      "use strict";
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make33412(scope));
    }, env);
  }

  // F25846
  function make25846(env) {
    return H.capture(function fn25846() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33413(scope));
    }, env);
  }

  // F25847
  function make25847(env) {
    return H.capture(function fn25847() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33414(scope));
    }, env);
  }

  // F33408 · ?anon_0_
  function make33408(env) {
    return H.capture(function fn33408() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 244; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 207; continue; }
              handler = 196;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r8 = env.p;
              r5 = r8[1];
              r7 = r5.prefetchRound;
              if (r7) { block = 143; continue; }
              r7 = H.scope(r8);
              r9 = r5.runPrefetchRound;
              r8 = r8[0];
              r10 = Reflect.apply(r9, r5, [r8]);
              r9 = r10.finally;
              r8 = make37239(r7);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[0] = r8;
              r5.prefetchRound = r8;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 196;
              r7 = r5.prefetchRound;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 168:
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 187:
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 196:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 207:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 230; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 230:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 242:
              handler = -1;
              throw r0;
            case 244:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33409 · ?anon_0_
  function make33409(env) {
    return H.capture(function fn33409() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1426; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 5;
              r13 = 0;
              r12 = void 0;
              r11 = 4;
              r10 = globalThis;
              r9 = env.p;
              r8 = 6;
              if (r15 === r7) { block = 1392; continue; }
            case 60:
              handler = 1344;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r13 === r15) { block = 628; continue; }
              if (r5 === r15) { block = 608; continue; }
              if (r4 === r15) { block = 507; continue; }
              if (r7 === r15) { block = 389; continue; }
              if (r11 === r15) { block = 239; continue; }
              if (r14 === r15) { block = 219; continue; }
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 180; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r16 = r16[1];
              r17 = r16.prefetchFailed;
              r16 = r17.delete;
              r15 = r15[5];
              r15 = r15.sessionId;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 174; continue; }
              r16 = r1[4];
              r15 = r16[4];
              r15 = r15 + r5;
              r16[4] = r15;
            case 174:
              handler = 1344;
              r1[7] = r13;
              block = 276; continue;
            case 180:
              handler = 1344;
              r1[7] = r13;
              r15 = r1[2];
              H.close(r15, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 210:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 219:
              handler = 1344;
              r15 = r1[6];
              r6 = r15;
              r1[7] = r13;
              r16 = r1[2];
              H.close(r16, true);
              throw r15;
            case 239:
              handler = 1344;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 361; continue; }
              r15 = r1[4];
              r15 = r15[3];
              r1[3] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[3] = r16;
              r1[2] = r15;
            case 276:
              handler = 1344;
              r16 = r1[3];
              r15 = r1[2];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[2] = r15;
              if (r15 === r12) { block = 987; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r1[7] = r4;
              r15[5] = r17;
              r17 = r16[1];
              r16 = r17.prefetchConversation;
              r15 = r15[5];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 361:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 380:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 389:
              handler = 1344;
              if (r3 === r5) { block = 498; continue; }
              if (r3 === r4) { block = 468; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r16 = r16[1];
              r17 = r16.prefetchFailed;
              r16 = r17.delete;
              r15 = r15[2];
              r15 = r15.sessionId;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 459; continue; }
              r15 = r1[4];
              r17 = r15[1];
              r16 = r17.push;
              r15 = r15[2];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 459:
              handler = 1344;
              r1[7] = r13;
              block = 833; continue;
            case 468:
              handler = 1344;
              r1[7] = r13;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 498:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 507:
              handler = 1344;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 569; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r17 = r16[1];
              r16 = r17.prefetchConversation;
              r15 = r15[2];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 569:
              handler = 1344;
              r1[7] = r13;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 599:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 608:
              handler = 1344;
              r15 = r1[6];
              r6 = r15;
              r1[7] = r13;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 628:
              handler = 1344;
              if (r3 === r5) { block = 1335; continue; }
              if (r3 === r4) { block = 1316; continue; }
              r1[5] = r9;
              r17 = H.scope(null);
              r1[4] = r17;
              r17[0] = r12;
              r17[1] = r12;
              r17[2] = r12;
              r17[3] = r12;
              r17[4] = r12;
              r17[5] = r12;
              r17[6] = r12;
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r16 = Reflect.apply(r15, r16, []);
              r15 = r9[1];
              r15 = r15.prefetchCooldownUntil;
              if (r16 < r15) { block = 1297; continue; }
              r15 = r9.p;
              r18 = r15[0];
              r16 = r15[1];
              r16 = r16[2];
              r16 = Reflect.apply(r18, r12, [r16]);
              r19 = r16.pickRecentSessions;
              r18 = r9[0];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[2];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.RECENT_PREFETCH_COUNT;
              r20 = r9[1];
              r15 = r20.hotSessionIds;
              r15 = Reflect.apply(r15, r20, []);
              r15 = Reflect.apply(r19, r12, [r18, r16, r15]);
              r17[0] = r15;
              r16 = r15.length;
              if (r16 === r13) { block = 1278; continue; }
              r16 = [];
              r17[1] = r16;
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 833:
              handler = 1344;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r12) { block = 910; continue; }
              r16 = r1[4];
              r15 = r1[5];
              r1[7] = r5;
              r16[2] = r17;
              r16 = r15[1];
              r15 = r16.yieldToBusyLink;
              r16 = Reflect.apply(r15, r16, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 910:
              handler = 1344;
              r15 = r1[4];
              r16 = r1[5];
              r18 = r15[1];
              r17 = r18.slice;
              r16 = r16.p;
              r16 = r16[4];
              r16 = Reflect.apply(r17, r18, [r13, r16]);
              r15[3] = r16;
              r16 = r15[1];
              r17 = r16.length;
              r16 = r15[3];
              r16 = r16.length;
              r16 = r17 - r16;
              r15[4] = r16;
              r15 = r15[3];
              r15 = r15.length;
              if (r15 > r13) { block = 1230; continue; }
            case 987:
              handler = 1344;
              r15 = r1[4];
              r16 = r15[4];
              r15 = r15[0];
              r15 = r15.length;
              if (r16 >= r15) { block = 1037; continue; }
              r15 = r1[5];
              r16 = r15[1];
              r16.prefetchFailedRounds = r13;
              r15 = r15[1];
              r15.prefetchCooldownUntil = r13;
              block = 1211; continue;
            case 1037:
              handler = 1344;
              r15 = r1[4];
              r16 = r1[5];
              r18 = r16[1];
              r17 = r18.prefetchFailedRounds;
              r17 = r17 + r5;
              r18.prefetchFailedRounds = r17;
              r20 = H.globalValue("Math");
              r19 = r20.min;
              r17 = r16.p;
              r21 = r17[0];
              r18 = r17[1];
              r18 = r18[2];
              r18 = Reflect.apply(r21, r12, [r18]);
              r21 = r18.PREFETCH_OFFLINE_BACKOFF_MS;
              r23 = H.globalValue("Math");
              r22 = r23.min;
              r18 = r16[1];
              r18 = r18.prefetchFailedRounds;
              r18 = r18 - r5;
              r25 = Reflect.apply(r22, r23, [r18, r4]);
              r26 = r4;
              r18 = r26 ** r25;
              r18 = r21 * r18;
              r21 = r17[0];
              r17 = r17[1];
              r17 = r17[2];
              r17 = Reflect.apply(r21, r12, [r17]);
              r17 = r17.PREFETCH_OFFLINE_BACKOFF_MAX_MS;
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r15[6] = r17;
              r16 = r16[1];
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r15 = r15[6];
              r15 = r17 + r15;
              r16.prefetchCooldownUntil = r15;
            case 1211:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1230:
              handler = 1344;
              r15 = r1[5];
              r15 = r15.p;
              r16 = r15[5];
              r15 = r15[3];
              r16 = Reflect.apply(r16, r12, [r15]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1278:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1297:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1316:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1335:
              handler = 1344;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1344:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r13 === r15) { block = 1383; continue; }
              if (r5 === r15) { block = 1374; continue; }
              r1[8] = r14;
              block = 60; continue;
            case 1374:
              handler = -1;
              r1[8] = r5;
              block = 60; continue;
            case 1383:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1392:
              handler = -1;
              if (r3 === r5) { block = 1424; continue; }
              if (r3 === r4) { block = 1412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1424:
              handler = -1;
              throw r0;
            case 1426:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33410 · ?anon_0_
  function make33410(env) {
    return H.capture(function fn33410() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 371; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 334; continue; }
              handler = 323;
              r2 = r4;
              r1[0] = r4;
              r5 = r1[1];
              r10 = 0;
              if (r10 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 323;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 323;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 323;
              r5 = 1;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r8 = env.p;
              r7 = r8[0];
              r9 = r7.facts;
              r7 = r9.openSession;
              r9 = Reflect.apply(r7, r9, []);
              r7 = null;
              r7 = r9 !== r7;
              if (r7) { block = 219; continue; }
              r9 = r8.p;
              r12 = r9[0];
              r9 = r9[1];
              r9 = r9[3];
              r11 = void 0;
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r9.requestsInFlight;
              r9 = Reflect.apply(r9, r11, []);
              if (!(r9 === r10)) { block = 219; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 219:
              handler = 323;
              r8 = r8.p;
              r9 = r8[5];
              r11 = r8[0];
              r8 = r8[1];
              r10 = r8[2];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              if (r7) { block = 257; continue; }
              r7 = r10.PREFETCH_BUSY_SETTLE_MS;
              block = 263; continue;
            case 257:
              handler = 323;
              r7 = r10.PREFETCH_FOREGROUND_GAP_MS;
            case 263:
              handler = 323;
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 295:
              handler = 323;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 314:
              handler = 323;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 323:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 334:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 357; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 357:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 369:
              handler = -1;
              throw r0;
            case 371:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33411 · ?anon_0_
  function make33411(env) {
    return H.capture(function fn33411() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 2269; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = env.p;
              r16 = "cache.load:warmerTail";
              r15 = 4;
              r14 = "idle";
              r12 = 5;
              r11 = 6;
              r10 = 7;
              r9 = null;
              r8 = true;
              if (r20 === r7) { block = 2235; continue; }
            case 75:
              handler = 2187;
              r2 = r4;
              r1[6] = r4;
              r20 = r1[5];
              if (r19 === r20) { block = 1727; continue; }
              if (r5 === r20) { block = 1681; continue; }
              if (r4 === r20) { block = 1554; continue; }
              if (r7 === r20) { block = 462; continue; }
              if (r15 === r20) { block = 383; continue; }
              if (r12 === r20) { block = 304; continue; }
              if (r11 === r20) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 149; continue; }
              r1[4] = r5;
              block = 1625; continue;
            case 149:
              handler = 2187;
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r22 = r21.prefetchInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 205:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 214:
              handler = 2187;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 239; continue; }
              r20 = r1[1];
              r20[4] = r0;
              r20[5] = r8;
              block = 826; continue;
            case 239:
              handler = 2187;
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r22 = r21.prefetchInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 295:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 304:
              handler = 2187;
              if (r3 === r5) { block = 374; continue; }
              r22 = r0;
              if (!(r3 === r4)) { block = 776; continue; }
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r23 = r21.prefetchInFlight;
              r21 = r23.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r23, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 374:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 383:
              handler = 2187;
              if (r3 === r5) { block = 453; continue; }
              r23 = r0;
              if (!(r3 === r4)) { block = 620; continue; }
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r24 = r21.prefetchInFlight;
              r21 = r24.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r24, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 453:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 462:
              handler = 2187;
              if (r3 === r5) { block = 1545; continue; }
              if (r3 === r4) { block = 1489; continue; }
              r21 = r1[1];
              r21[0] = r0;
              r24 = r21[0];
              r20 = 0;
              if (!r24) { block = 538; continue; }
              r24 = r1[2];
              r24 = r24.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[2];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.cachedNewestMessageTime;
              r21 = r21[0];
              r21 = r21.items;
              r20 = Reflect.apply(r24, r18, [r21]);
            case 538:
              handler = 2187;
              r21 = r1[1];
              r21[1] = r20;
              r20 = r21[0];
              if (!r20) { block = 604; continue; }
              r20 = r1[2];
              r24 = r20.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[2];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.conversationCacheCovers;
              r21 = r21[1];
              r20 = r20[0];
              r20 = Reflect.apply(r24, r18, [r21, r20]);
              if (r20) { block = 1433; continue; }
            case 604:
              handler = 2187;
              r20 = r1[1];
              r21 = r20[0];
              r23 = null;
              if (r21) { block = 1360; continue; }
            case 620:
              handler = 2187;
              r21 = r1[1];
              r21[2] = r23;
              r23 = r21[0];
              if (!r23) { block = 698; continue; }
              r23 = r21[2];
              if (r23) { block = 698; continue; }
              r1[4] = r19;
              r23 = r1[2];
              r24 = r23[1];
              r25 = r24.prefetchInFlight;
              r24 = r25.delete;
              r23 = r23[0];
              r23 = r23.sessionId;
              r23 = Reflect.apply(r24, r25, [r23]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 698:
              handler = 2187;
              r24 = r21[2];
              r23 = 0;
              if (!r24) { block = 752; continue; }
              r24 = r1[2];
              r24 = r24.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.cacheWatermark;
              r21 = r21[2];
              r21 = r21.items;
              r23 = Reflect.apply(r24, r18, [r21]);
            case 752:
              handler = 2187;
              r21 = r1[1];
              r21[3] = r23;
              r21 = r21[3];
              r21 = r21 > r19;
              r22 = null;
              if (r21) { block = 1248; continue; }
            case 776:
              handler = 2187;
              r21 = r1[1];
              r21[4] = r22;
              r22 = r21[4];
              r22 = !r22;
              r21[5] = r22;
              r21 = r21[4];
              if (!r21) { block = 1142; continue; }
              r21 = r1[1];
              r21 = r21[4];
              r21 = r21.resyncRequired;
              if (r21 === r8) { block = 1142; continue; }
            case 826:
              handler = 2187;
              r21 = r1[1];
              r22 = r1[2];
              r23 = r22[1];
              r23.prefetchFailureStreak = r19;
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[2];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.cachedNewestMessageTime;
              r22 = r21[4];
              r22 = r22.items;
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[6] = r22;
              r21 = r21[4];
              r22 = r21.toolResults;
              r23 = r22 == r9;
              r21 = void 0;
              if (r23) { block = 913; continue; }
              r21 = r22.length;
            case 913:
              handler = 2187;
              r1[0] = r21;
              if (!(r21 == r9)) { block = 925; continue; }
              r1[0] = r19;
            case 925:
              handler = 2187;
              r21 = r1[1];
              r22 = r1[0];
              r22 = r22 > r19;
              r21[7] = r22;
              r21 = r21[2];
              if (!r21) { block = 1031; continue; }
              r21 = r1[1];
              r22 = r21[6];
              r21 = r21[1];
              if (!(r22 <= r21)) { block = 1031; continue; }
              r21 = r1[1];
              r21 = r21[7];
              if (r21) { block = 1031; continue; }
              r1[4] = r19;
              r21 = r1[2];
              r22 = r21[1];
              r23 = r22.prefetchInFlight;
              r22 = r23.delete;
              r21 = r21[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r22, r23, [r21]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1031:
              handler = 2187;
              r21 = r1[1];
              r22 = r1[2];
              r25 = r22.p;
              r24 = r25[0];
              r23 = r25[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r18, [r23]);
              r24 = r23.runConversationCacheTransaction;
              r23 = r22[1];
              r23 = r23.api;
              r23 = r23.session;
              r22 = r22[0];
              r22 = r22.sessionId;
              r25 = r25[2];
              r25 = r25.default;
              r21 = make37241(r21);
              r21 = Reflect.apply(r25, r18, [r21]);
              r22 = Reflect.apply(r24, r18, [r23, r22, r21]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1142:
              handler = 2187;
              r21 = r1[2];
              r22 = r21[1];
              r24 = r22.api;
              r23 = r24.messages;
              r22 = r21[0];
              r22 = r22.sessionId;
              r21 = r21.p;
              r25 = r21[0];
              r21 = r21[1];
              r21 = r21[2];
              r21 = Reflect.apply(r25, r18, [r21]);
              r33 = r21.PREFETCH_MESSAGE_LIMIT;
              r36 = r24;
              r35 = r22;
              r34 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = false;
              r29 = false;
              r28 = false;
              r27 = r14;
              r22 = Reflect.apply(r23, r36, [r35, r34, r33, r32, r31, r30, r29, r28, r27]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1248:
              handler = 2187;
              r21 = r1[1];
              r22 = r1[2];
              r23 = r22[1];
              r25 = r23.api;
              r24 = r25.messages;
              r23 = r22[0];
              r23 = r23.sessionId;
              r22 = r22.p;
              r26 = r22[0];
              r22 = r22[1];
              r22 = r22[4];
              r22 = Reflect.apply(r26, r18, [r22]);
              r33 = r22.SESSION_ACTIVITY_MESSAGE_LIMIT;
              r32 = r21[3];
              r36 = r25;
              r35 = r23;
              r34 = void 0;
              r31 = void 0;
              r30 = false;
              r29 = false;
              r28 = false;
              r27 = r14;
              r22 = Reflect.apply(r24, r36, [r35, r34, r33, r32, r31, r30, r29, r28, r27]);
              r1[5] = r12;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1360:
              handler = 2187;
              r21 = r1[2];
              r21 = r21.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r18, [r21]);
              r21 = r21.measureAsync;
              r20 = r20.p;
              r20 = make37240(r20);
              r21 = Reflect.apply(r21, r18, [r16, r20]);
              r1[5] = r15;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1433:
              handler = 2187;
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r22 = r21.prefetchInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1489:
              handler = 2187;
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r22 = r21.prefetchInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1545:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1554:
              handler = 2187;
              r20 = r1[2];
              r6 = r1[3];
              r1[4] = r5;
              r21 = r20[1];
              r23 = r21.prefetchFailed;
              r22 = r23.add;
              r21 = r20[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r22, r23, [r21]);
              r22 = r20[1];
              r21 = r22.prefetchFailureStreak;
              r21 = r21 + r5;
              r22.prefetchFailureStreak = r21;
              r20 = r20[1];
              r20 = r20.prefetchFailureStreak;
            case 1625:
              handler = 2187;
              r1[4] = r19;
              r20 = r1[2];
              r21 = r20[1];
              r22 = r21.prefetchInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1681:
              handler = 2187;
              r21 = r1[2];
              r20 = r1[3];
              r6 = r20;
              r1[4] = r19;
              r22 = r21[1];
              r23 = r22.prefetchInFlight;
              r22 = r23.delete;
              r21 = r21[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r22, r23, [r21]);
              throw r20;
            case 1727:
              handler = 2187;
              if (r3 === r5) { block = 2178; continue; }
              if (r3 === r4) { block = 2159; continue; }
              r1[2] = r17;
              r20 = H.scope(r17);
              r1[1] = r20;
              r20[0] = r18;
              r20[1] = r18;
              r20[2] = r18;
              r20[3] = r18;
              r20[4] = r18;
              r20[5] = r18;
              r20[6] = r18;
              r20[7] = r18;
              r20 = r17[1];
              r21 = r20.facts;
              r20 = r21.openSession;
              r21 = Reflect.apply(r20, r21, []);
              r20 = r17[0];
              r20 = r20.sessionId;
              if (r21 === r20) { block = 2140; continue; }
              r20 = r17[1];
              r22 = r20.prefetchInFlight;
              r21 = r22.has;
              r20 = r17[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 2121; continue; }
              r20 = r17[1];
              r22 = r20.activityInFlight;
              r21 = r22.has;
              r20 = r17[0];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 2121; continue; }
              r20 = r17.p;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r18, [r21]);
              r23 = r21.isBodyCacheWriteInFlight;
              r21 = r17[1];
              r21 = r21.api;
              r22 = r21.session;
              r21 = r17[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r23, r18, [r22, r21]);
              if (r21) { block = 2121; continue; }
              r21 = r17[1];
              r23 = r21.prefetchInFlight;
              r22 = r23.add;
              r21 = r17[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r22, r23, [r21]);
              r21 = r17[1];
              r23 = r21.prefetchFailed;
              r22 = r23.delete;
              r21 = r17[0];
              r21 = r21.sessionId;
              r21 = Reflect.apply(r22, r23, [r21]);
              r1[4] = r4;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r18, [r21]);
              r23 = r21.loadConversationWindow;
              r21 = r17[1];
              r21 = r21.api;
              r22 = r21.session;
              r21 = r17[0];
              r21 = r21.sessionId;
              r24 = r20[0];
              r20 = r20[1];
              r20 = r20[2];
              r20 = Reflect.apply(r24, r18, [r20]);
              r20 = r20.PREFETCH_MESSAGE_LIMIT;
              r21 = Reflect.apply(r23, r18, [r22, r21, r20]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 2121:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 2140:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 2159:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 2178:
              handler = 2187;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 2187:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[3] = r20;
              r20 = r1[4];
              if (r19 === r20) { block = 2226; continue; }
              if (r5 === r20) { block = 2217; continue; }
              r1[5] = r4;
              block = 75; continue;
            case 2217:
              handler = -1;
              r1[5] = r5;
              block = 75; continue;
            case 2226:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 2235:
              handler = -1;
              if (r3 === r5) { block = 2267; continue; }
              if (r3 === r4) { block = 2255; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2255:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2267:
              handler = -1;
              throw r0;
            case 2269:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33412 · ?anon_0_
  function make33412(env) {
    return H.capture(function fn33412() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 627; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r12 === r7) { block = 593; continue; }
            case 53:
              handler = 558;
              r2 = r4;
              r1[10] = r4;
              r12 = r1[9];
              if (r11 === r12) { block = 148; continue; }
              if (r5 === r12) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[8] = r11;
              block = 312; continue;
            case 89:
              handler = 558;
              r1[8] = r11;
              r12 = r1[1];
              H.close(r12, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 119:
              handler = 558;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 128:
              handler = 558;
              r12 = r1[7];
              r6 = r12;
              r1[8] = r11;
              r13 = r1[1];
              H.close(r13, true);
              throw r12;
            case 148:
              handler = 558;
              if (r3 === r5) { block = 549; continue; }
              if (r3 === r4) { block = 530; continue; }
              r1[6] = r9;
              r12 = H.scope(null);
              r1[5] = r12;
              r12[0] = r10;
              r12[1] = r10;
              r13 = r8[0];
              r12 = r8[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r10, [r12]);
              r14 = r12.prioritizeSessionActivity;
              r1[0] = r11;
              r12 = r9[0];
              r13 = r12.activityPending;
              r12 = r13.entries;
              r18 = Reflect.apply(r12, r13, []);
              r13 = [];
              r17 = r1[0];
              r19 = r13;
              r12 = H.append(r19, r18, r17);
              r1[0] = r12;
              r12 = r9[0];
              r15 = r12.facts;
              r12 = r15.items;
              r12 = Reflect.apply(r12, r15, []);
              r12 = Reflect.apply(r14, r10, [r13, r12]);
              r13 = r9[0];
              r14 = r13.activityPending;
              r13 = r14.clear;
              r13 = Reflect.apply(r13, r14, []);
              r1[2] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[2] = r13;
              r1[1] = r12;
            case 312:
              handler = 558;
              r13 = r1[2];
              r12 = r1[1];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[1] = r12;
              if (r12 === r10) { block = 511; continue; }
              r1[8] = r5;
              r1[3] = r13;
              r12 = r13;
              r14 = H.begin(r12);
              r1[3] = r12;
              r1[4] = r10;
              r13 = r14;
              step = H.next(r13); if (step) { r12 = step.value; } else { r13 = r12 = void 0; };
              r16 = r13;
              r13 = r16 === r10;
              if (r13) { block = 378; continue; }
              r1[4] = r12;
            case 378:
              handler = 558;
              r14 = r1[5];
              r12 = r1[4];
              r14[0] = r12;
              r1[4] = r10;
              r12 = r16;
              if (r13) { block = 434; continue; }
              r15 = r1[3];
              r14 = r16;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r15 = r14 === r10;
              r13 = r15;
              r12 = r14;
              if (r15) { block = 434; continue; }
              r1[4] = r16;
              r13 = r15;
              r12 = r14;
            case 434:
              handler = 558;
              r15 = r1[5];
              r14 = r1[4];
              r15[1] = r14;
              if (r13) { block = 452; continue; }
              H.close(r12, false);
            case 452:
              handler = 558;
              r12 = r1[5];
              r13 = r1[6];
              r15 = r13[0];
              r14 = r15.refreshSessionActivity;
              r13 = r12[0];
              r12 = r12[1];
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 511:
              handler = 558;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 530:
              handler = 558;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 549:
              handler = 558;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 558:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[7] = r12;
              r12 = r1[8];
              if (r11 === r12) { block = 584; continue; }
              r1[9] = r5;
              block = 53; continue;
            case 584:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 593:
              handler = -1;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 613; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 613:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 625:
              handler = -1;
              throw r0;
            case 627:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33413 · ?anon_0_
  function make33413(env) {
    return H.capture(function fn33413() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 481; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 444; continue; }
              handler = 433;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 126; continue; }
              r5 = 1;
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r7 = r5[0];
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 98:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 117:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 126:
              handler = 433;
              r5 = 1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r9 = env.p;
              r7 = H.scope(r9);
              r1[0] = r7;
              r12 = void 0;
              r7[0] = r12;
              r7 = r9.p;
              r11 = r7[0];
              r10 = r7[1];
              r7 = r10[6];
              r7 = Reflect.apply(r11, r12, [r7]);
              r8 = r7.loadConversationSnapshot;
              r13 = r9[2];
              r7 = r13.api;
              r7 = r7.session;
              r14 = r9[0];
              r7 = Reflect.apply(r8, r12, [r7, r14]);
              if (!r7) { block = 281; continue; }
              r8 = r9[1];
              if (!r8) { block = 386; continue; }
              r15 = r10[6];
              r15 = Reflect.apply(r11, r12, [r15]);
              r16 = r15.cacheWatermark;
              r15 = r7.items;
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r10[6];
              r16 = Reflect.apply(r11, r12, [r16]);
              r16 = r16.cacheWatermark;
              r8 = r8.items;
              r8 = Reflect.apply(r16, r12, [r8]);
              if (r15 >= r8) { block = 386; continue; }
            case 281:
              handler = 433;
              r8 = r9[1];
              if (!r8) { block = 308; continue; }
              r15 = r13.facts;
              r13 = r15.openSession;
              r13 = Reflect.apply(r13, r15, []);
              if (!(r13 === r14)) { block = 367; continue; }
            case 308:
              handler = 433;
              r10 = r10[7];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.measureAsync;
              r10 = "cache.load:warmerLatest";
              r9 = make37242(r9);
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r9;
              return r5;
            case 367:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 386:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 405:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 424:
              handler = 433;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 433:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 444:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 479; continue; }
              if (r3 === r4) { block = 467; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 467:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 479:
              handler = -1;
              throw r0;
            case 481:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33414 · ?anon_0_
  function make33414(env) {
    return H.capture(function fn33414() {
      "use strict";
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
              if (r0 === r4) { block = 2382; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = env.p;
              r15 = "cache.load:warmerFill";
              r14 = 4;
              r13 = "sync";
              r11 = 5;
              r10 = null;
              r9 = 6;
              r8 = globalThis;
              if (r19 === r7) { block = 2348; continue; }
            case 72:
              handler = 2300;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 1559; continue; }
              if (r5 === r19) { block = 1518; continue; }
              if (r4 === r19) { block = 1425; continue; }
              if (r7 === r19) { block = 897; continue; }
              if (r14 === r19) { block = 630; continue; }
              if (r11 === r19) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 139; continue; }
              r1[3] = r5;
              block = 1467; continue;
            case 139:
              handler = 2300;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 190:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 199:
              handler = 2300;
              if (r3 === r5) { block = 621; continue; }
              if (r3 === r4) { block = 570; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r19[4] = r0;
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.isConversationCacheGenerationCurrent;
              r21 = r20[2];
              r21 = r21.api;
              r21 = r21.session;
              r20 = r20[0];
              r19 = r19[0];
              r19 = Reflect.apply(r22, r17, [r21, r20, r19]);
              if (r19) { block = 335; continue; }
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 335:
              handler = 2300;
              r19 = r1[0];
              r20 = r1[1];
              r20 = r20[2];
              r20.activityFailureStreak = r18;
              r21 = H.globalValue("Array");
              r20 = r21.isArray;
              r19 = r19[4];
              r19 = r19.items;
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 387; continue; }
              r21 = [];
              block = 400; continue;
            case 387:
              handler = 2300;
              r19 = r1[0];
              r19 = r19[4];
              r21 = r19.items;
            case 400:
              handler = 2300;
              r19 = r1[0];
              r20 = r1[1];
              r19[5] = r21;
              r21 = r19[5];
              r21 = r21.length;
              r19[6] = r21;
              r23 = r20.p;
              r22 = r23[0];
              r21 = r23[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r17, [r21]);
              r24 = r21.applyToolResultPatches;
              r22 = r19[5];
              r21 = r19[4];
              r21 = r21.toolResults;
              r21 = Reflect.apply(r24, r17, [r22, r21]);
              r19[5] = r21;
              r22 = r23[0];
              r21 = r23[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.runConversationCacheTransaction;
              r21 = r20[2];
              r21 = r21.api;
              r21 = r21.session;
              r20 = r20[0];
              r23 = r23[2];
              r23 = r23.default;
              r19 = make37244(r19);
              r19 = Reflect.apply(r23, r17, [r19]);
              r20 = Reflect.apply(r22, r17, [r21, r20, r19]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 570:
              handler = 2300;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 621:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 630:
              handler = 2300;
              if (r3 === r5) { block = 888; continue; }
              if (r3 === r4) { block = 837; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r19[2] = r0;
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.isConversationCacheGenerationCurrent;
              r21 = r20[2];
              r21 = r21.api;
              r21 = r21.session;
              r20 = r20[0];
              r19 = r19[0];
              r19 = Reflect.apply(r22, r17, [r21, r20, r19]);
              if (r19) { block = 766; continue; }
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 766:
              handler = 2300;
              r20 = r1[0];
              r21 = r20[2];
              r19 = 0;
              if (!r21) { block = 824; continue; }
              r21 = r1[1];
              r21 = r21.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.cacheWatermark;
              r20 = r20[2];
              r20 = r20.items;
              r19 = Reflect.apply(r21, r17, [r20]);
            case 824:
              handler = 2300;
              r21 = r1[0];
              r21[3] = r19;
              block = 1063; continue;
            case 837:
              handler = 2300;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r22 = r20.activityInFlight;
              r20 = r22.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r22, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 888:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 897:
              handler = 2300;
              if (r3 === r5) { block = 1416; continue; }
              if (r3 === r4) { block = 1365; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r19[1] = r0;
              r22 = r20.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r22.isConversationCacheGenerationCurrent;
              r22 = r20[2];
              r22 = r22.api;
              r22 = r22.session;
              r20 = r20[0];
              r19 = r19[0];
              r19 = Reflect.apply(r23, r17, [r22, r20, r19]);
              if (r19) { block = 1033; continue; }
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r22 = r20.activityInFlight;
              r20 = r22.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r22, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 1033:
              handler = 2300;
              r19 = r1[0];
              r19[2] = r10;
              r20 = r19[1];
              if (r20 === r10) { block = 1292; continue; }
              r20 = r19[1];
              r19[3] = r20;
              r21 = r19;
            case 1063:
              handler = 2300;
              r20 = r1[1];
              r22 = r20.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[4];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.shouldFetchActivity;
              r21 = r21[3];
              r20 = r20[1];
              r20 = Reflect.apply(r22, r17, [r21, r20]);
              if (r20) { block = 1162; continue; }
              r1[3] = r18;
              r20 = r1[1];
              r21 = r20[2];
              r22 = r21.activityInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = Reflect.apply(r21, r22, [r20]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1162:
              handler = 2300;
              r20 = r1[0];
              r21 = r1[1];
              r22 = r21[2];
              r24 = r22.api;
              r23 = r24.messages;
              r22 = r21[0];
              r21 = r21.p;
              r25 = r21[0];
              r21 = r21[1];
              r21 = r21[4];
              r21 = Reflect.apply(r25, r17, [r21]);
              r21 = r21.SESSION_ACTIVITY_MESSAGE_LIMIT;
              r20 = r20[3];
              r25 = r20 > r18;
              r20 = void 0;
              if (!r25) { block = 1236; continue; }
              r25 = r1[0];
              r20 = r25[3];
            case 1236:
              handler = 2300;
              r35 = r24;
              r34 = r22;
              r33 = void 0;
              r32 = r21;
              r31 = r20;
              r30 = void 0;
              r29 = false;
              r28 = false;
              r27 = false;
              r26 = r13;
              r21 = Reflect.apply(r23, r35, [r34, r33, r32, r31, r30, r29, r28, r27, r26]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1292:
              handler = 2300;
              r20 = r1[1];
              r20 = r20.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.measureAsync;
              r19 = r19.p;
              r19 = make37243(r19);
              r20 = Reflect.apply(r20, r17, [r15, r19]);
              r1[4] = r14;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1365:
              handler = 2300;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1416:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1425:
              handler = 2300;
              r19 = r1[1];
              r6 = r1[2];
              r1[3] = r5;
              r21 = r19[2];
              r20 = r21.activityFailureStreak;
              r20 = r20 + r5;
              r21.activityFailureStreak = r20;
              r19 = r19[2];
              r19 = r19.activityFailureStreak;
            case 1467:
              handler = 2300;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[2];
              r21 = r20.activityInFlight;
              r20 = r21.delete;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 1518:
              handler = 2300;
              r20 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r18;
              r21 = r20[2];
              r22 = r21.activityInFlight;
              r21 = r22.delete;
              r20 = r20[0];
              r20 = Reflect.apply(r21, r22, [r20]);
              throw r19;
            case 1559:
              handler = 2300;
              if (r3 === r5) { block = 2291; continue; }
              if (r3 === r4) { block = 2272; continue; }
              r1[1] = r16;
              r23 = H.scope(r16);
              r1[0] = r23;
              r23[0] = r17;
              r23[1] = r17;
              r23[2] = r17;
              r23[3] = r17;
              r23[4] = r17;
              r23[5] = r17;
              r23[6] = r17;
              r19 = r16[2];
              r21 = r19.activityInFlight;
              r20 = r21.has;
              r19 = r16[0];
              r20 = Reflect.apply(r20, r21, [r19]);
              r19 = r16[2];
              if (r20) { block = 2178; continue; }
              r22 = r19.prefetchInFlight;
              r21 = r22.has;
              r20 = r16[0];
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 2080; continue; }
              r21 = r16.p;
              r22 = r21[0];
              r20 = r21[1];
              r20 = r20[5];
              r20 = Reflect.apply(r22, r17, [r20]);
              r24 = r20.isBodyCacheWriteInFlight;
              r20 = r16[2];
              r20 = r20.api;
              r22 = r20.session;
              r20 = r16[0];
              r22 = Reflect.apply(r24, r17, [r22, r20]);
              r20 = r16[2];
              if (r22) { block = 1986; continue; }
              r25 = r20.facts;
              r24 = r25.archived;
              r22 = r16[0];
              r22 = Reflect.apply(r24, r25, [r22]);
              if (r22) { block = 1967; continue; }
              r22 = r16[2];
              r24 = r22.facts;
              r22 = r24.openSession;
              r24 = Reflect.apply(r22, r24, []);
              r22 = r16[0];
              if (r24 === r22) { block = 1948; continue; }
              r24 = r21[0];
              r22 = r21[1];
              r22 = r22[6];
              r22 = Reflect.apply(r24, r17, [r22]);
              r25 = r22.conversationCacheGeneration;
              r22 = r16[2];
              r22 = r22.api;
              r24 = r22.session;
              r22 = r16[0];
              r22 = Reflect.apply(r25, r17, [r24, r22]);
              r23[0] = r22;
              r22 = r16[2];
              r24 = r22.activityInFlight;
              r23 = r24.add;
              r22 = r16[0];
              r22 = Reflect.apply(r23, r24, [r22]);
              r1[3] = r4;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r17, [r21]);
              r23 = r21.conversationCacheWatermark;
              r21 = r16[2];
              r21 = r21.api;
              r22 = r21.session;
              r21 = r16[0];
              r22 = Reflect.apply(r23, r17, [r22, r21]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1948:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1967:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1986:
              handler = 2300;
              r22 = r20.activityPending;
              r21 = r22.get;
              r20 = r16[0];
              r21 = Reflect.apply(r21, r22, [r20]);
              if (r21 === r17) { block = 2018; continue; }
              r20 = r16[1];
              if (!(r21 < r20)) { block = 2047; continue; }
            case 2018:
              handler = 2300;
              r20 = r16[2];
              r23 = r20.activityPending;
              r22 = r23.set;
              r21 = r16[0];
              r20 = r16[1];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
            case 2047:
              handler = 2300;
              r21 = r16[2];
              r20 = r21.scheduleActivityFlush;
              r20 = Reflect.apply(r20, r21, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 2080:
              handler = 2300;
              r20 = r16[2];
              r22 = r20.activityPending;
              r21 = r22.get;
              r20 = r16[0];
              r21 = Reflect.apply(r21, r22, [r20]);
              if (r21 === r17) { block = 2116; continue; }
              r20 = r16[1];
              if (!(r21 < r20)) { block = 2145; continue; }
            case 2116:
              handler = 2300;
              r20 = r16[2];
              r23 = r20.activityPending;
              r22 = r23.set;
              r21 = r16[0];
              r20 = r16[1];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
            case 2145:
              handler = 2300;
              r21 = r16[2];
              r20 = r21.scheduleActivityFlush;
              r20 = Reflect.apply(r20, r21, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 2178:
              handler = 2300;
              r21 = r19.activityPending;
              r20 = r21.get;
              r19 = r16[0];
              r20 = Reflect.apply(r20, r21, [r19]);
              if (r20 === r17) { block = 2210; continue; }
              r19 = r16[1];
              if (!(r20 < r19)) { block = 2239; continue; }
            case 2210:
              handler = 2300;
              r19 = r16[2];
              r22 = r19.activityPending;
              r21 = r22.set;
              r20 = r16[0];
              r19 = r16[1];
              r19 = Reflect.apply(r21, r22, [r20, r19]);
            case 2239:
              handler = 2300;
              r20 = r16[2];
              r19 = r20.scheduleActivityFlush;
              r19 = Reflect.apply(r19, r20, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 2272:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 2291:
              handler = 2300;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 2300:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 2339; continue; }
              if (r5 === r19) { block = 2330; continue; }
              r1[4] = r4;
              block = 72; continue;
            case 2330:
              handler = -1;
              r1[4] = r5;
              block = 72; continue;
            case 2339:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 2348:
              handler = -1;
              if (r3 === r5) { block = 2380; continue; }
              if (r3 === r4) { block = 2368; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2368:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2380:
              handler = -1;
              throw r0;
            case 2382:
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

  // F37239
  function make37239(env) {
    return H.capture(function fn37239() {
      "use strict";
      var r0, r1, r2, r3;
      r1 = env.p;
      r1 = r1[1];
      r3 = r1.prefetchRound;
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1.prefetchRound = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37240
  function make37240(env) {
    return H.capture(function fn37240() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_loadConversationCache = value4.loadConversationCache;
      const value5 = env[1];
      const get_api = value5.api;
      const get_session = get_api.session;
      const value6 = env[0];
      const get_sessionId = value6.sessionId;
      return get_loadConversationCache(get_session, get_sessionId);
    }, env);
  }

  // F37241
  function make37241(env) {
    return H.capture(function fn37241() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38513(scope));
    }, env);
  }

  // F37242
  function make37242(env) {
    return H.capture(function fn37242() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_loadConversationCache = value4.loadConversationCache;
      const value5 = env[2];
      const get_api = value5.api;
      const get_session = get_api.session;
      const value6 = env[0];
      return get_loadConversationCache(get_session, value6);
    }, env);
  }

  // F37243
  function make37243(env) {
    return H.capture(function fn37243() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_loadConversationCache = value4.loadConversationCache;
      const value5 = env[2];
      const get_api = value5.api;
      const get_session = get_api.session;
      const value6 = env[0];
      return get_loadConversationCache(get_session, value6);
    }, env);
  }

  // F37244
  function make37244(env) {
    return H.capture(function fn37244() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38514(scope));
    }, env);
  }

  // F38513 · ?anon_0_
  function make38513(env) {
    return H.capture(function fn38513() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 976; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 939; continue; }
              handler = 928;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 736; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 928;
              if (r3 === r5) { block = 727; continue; }
              if (r3 === r4) { block = 708; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[0] = r0;
              r9 = r7[2];
              if (!r9) { block = 180; continue; }
              r8 = r8[0];
              if (r8) { block = 180; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 180:
              handler = 928;
              r7 = r7.p;
              r8 = r7[1];
              r9 = r8.facts;
              r8 = r9.openSession;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7[0];
              r7 = r7.sessionId;
              if (r8 === r7) { block = 689; continue; }
              r7 = r1[2];
              r7 = r7[0];
              r1[0] = r7;
              r9 = null;
              if (!(r7 == r9)) { block = 250; continue; }
              r7 = r1[3];
              r7 = r7[2];
              r1[0] = r7;
            case 250:
              handler = 928;
              r8 = r1[2];
              r7 = r1[3];
              r10 = r1[0];
              r8[1] = r10;
              r10 = r7[5];
              if (r10) { block = 361; continue; }
              r10 = r7.p.p;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r11 = void 0;
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.mergeIncrementalMessages;
              r12 = r8[1];
              r13 = r12 == r9;
              r8 = void 0;
              if (r13) { block = 320; continue; }
              r8 = r12.items;
            case 320:
              handler = 928;
              r1[1] = r8;
              if (!(r8 == r9)) { block = 336; continue; }
              r8 = [];
              r1[1] = r8;
            case 336:
              handler = 928;
              r8 = r1[3];
              r9 = r1[1];
              r8 = r8[4];
              r8 = r8.items;
              r9 = Reflect.apply(r10, r11, [r9, r8]);
              block = 370; continue;
            case 361:
              handler = 928;
              r7 = r7[4];
              r9 = r7.items;
            case 370:
              handler = 928;
              r8 = r1[2];
              r7 = r1[3];
              r8[2] = r9;
              r7 = r7.p.p;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[8];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.applyToolResultPatches;
              r8 = r8[2];
              r8 = r8.length;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r11, [r7]);
              r7 = r7.PREFETCH_MESSAGE_LIMIT;
              if (r8 > r7) { block = 457; continue; }
              r7 = r1[2];
              r9 = r7[2];
              block = 509; continue;
            case 457:
              handler = 928;
              r8 = r1[2];
              r7 = r1[3];
              r12 = r8[2];
              r8 = r12.slice;
              r7 = r7.p.p;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r11, [r7]);
              r7 = r7.PREFETCH_MESSAGE_LIMIT;
              r7 = -r7;
              r9 = Reflect.apply(r8, r12, [r7]);
            case 509:
              handler = 928;
              r12 = r1[2];
              r7 = r1[3];
              r8 = r7[4];
              r8 = r8.toolResults;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r12[3] = r8;
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.saveConversationCache;
              r7 = r7.p;
              r8 = r7[1];
              r8 = r8.api;
              r9 = r8.session;
              r7 = r7[0];
              r8 = r7.sessionId;
              r7 = {items: null, hasMore: null};
              r13 = r12[3];
              r7.items = r13;
              r13 = r12[1];
              r12 = false;
              if (!r13) { block = 628; continue; }
              r13 = r1[2];
              r13 = r13[1];
              r12 = r13.hasMore;
            case 628:
              handler = 928;
              if (r12) { block = 651; continue; }
              r13 = r1[3];
              r13 = r13[4];
              r14 = r13.hasMore;
              r13 = true;
              r12 = r14 === r13;
            case 651:
              handler = 928;
              r7.hasMore = r12;
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 689:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 708:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 727:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 736:
              handler = 928;
              r5 = 1;
              if (r3 === r5) { block = 919; continue; }
              if (r3 === r4) { block = 900; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r8 = r7.p;
              r9 = r8[1];
              r10 = r9.facts;
              r9 = r10.openSession;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r8[0];
              r9 = r9.sessionId;
              if (r10 === r9) { block = 881; continue; }
              r10 = r8[1];
              r9 = r10.latestWindow;
              r8 = r8[0];
              r8 = r8.sessionId;
              r7 = r7[2];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 881:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 900:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 919:
              handler = 928;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 928:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 939:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 974; continue; }
              if (r3 === r4) { block = 962; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 962:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 974:
              handler = -1;
              throw r0;
            case 976:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38514 · ?anon_0_
  function make38514(env) {
    return H.capture(function fn38514() {
      "use strict";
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1827; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1790; continue; }
              handler = 1779;
              r2 = r4;
              r1[3] = r4;
              r8 = r1[2];
              r11 = 0;
              if (r11 === r8) { block = 1188; continue; }
              r5 = 1;
              if (r5 === r8) { block = 1133; continue; }
              if (r4 === r8) { block = 1055; continue; }
              if (r6 === r8) { block = 197; continue; }
              r7 = 4;
              if (r7 === r8) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 114:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 133:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 142:
              handler = 1779;
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 169; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 169:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 188:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 197:
              handler = 1779;
              if (r3 === r5) { block = 1046; continue; }
              if (r3 === r4) { block = 1027; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[1] = r0;
              r7 = r7.p;
              r8 = r7[2];
              r9 = r8.facts;
              r8 = r9.openSession;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7[0];
              if (r8 === r7) { block = 1008; continue; }
              r7 = r1[0];
              r7 = r7[1];
              if (r7) { block = 307; continue; }
              r7 = r1[1];
              r8 = r7[2];
              if (r8) { block = 307; continue; }
              r7 = r7[3];
              if (!(r7 > r11)) { block = 307; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 307:
              handler = 1779;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[8];
              r13 = void 0;
              r8 = Reflect.apply(r9, r13, [r8]);
              r12 = r8.applyToolResultPatches;
              r7 = r7[1];
              if (r7) { block = 379; continue; }
              r7 = r1[1];
              r8 = r7[2];
              if (r8) { block = 368; continue; }
              r10 = [];
              block = 377; continue;
            case 368:
              handler = 1779;
              r7 = r7[2];
              r10 = r7.items;
            case 377:
              handler = 1779;
              block = 392; continue;
            case 379:
              handler = 1779;
              r7 = r1[0];
              r7 = r7[1];
              r10 = r7.items;
            case 392:
              handler = 1779;
              r9 = r1[0];
              r7 = r1[1];
              r8 = r7[4];
              r8 = r8.toolResults;
              r8 = Reflect.apply(r12, r13, [r10, r8]);
              r9[2] = r8;
              r7 = r7[6];
              if (r7 === r11) { block = 748; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8.p.p;
              r12 = r9[0];
              r10 = r9[1];
              r10 = r10[4];
              r10 = Reflect.apply(r12, r13, [r10]);
              r12 = r10.mergeIncrementalMessages;
              r10 = r7[2];
              r8 = r8[5];
              r8 = Reflect.apply(r12, r13, [r10, r8]);
              r7[4] = r8;
              r10 = r9[0];
              r8 = r9[1];
              r8 = r8[6];
              r8 = Reflect.apply(r10, r13, [r8]);
              r10 = r8.cacheWatermark;
              r8 = r7[4];
              r8 = Reflect.apply(r10, r13, [r8]);
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r13, [r9]);
              r9 = r9.cacheWatermark;
              r7 = r7[2];
              r7 = Reflect.apply(r9, r13, [r7]);
              if (r8 <= r7) { block = 729; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r9.saveConversationCache;
              r8 = r8.p;
              r9 = r8[2];
              r9 = r9.api;
              r10 = r9.session;
              r9 = r8[0];
              r8 = {items: null, hasMore: null};
              r14 = r7[4];
              r8.items = r14;
              r7 = r7[1];
              r14 = false;
              if (!r7) { block = 649; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r14 = r7.hasMore;
            case 649:
              handler = 1779;
              if (r14) { block = 672; continue; }
              r7 = r1[1];
              r7 = r7[4];
              r15 = r7.hasMore;
              r7 = true;
              r14 = r15 === r7;
            case 672:
              handler = 1779;
              r7 = r1[1];
              r8.hasMore = r14;
              r21 = r7[0];
              r25 = void 0;
              r24 = r10;
              r23 = r9;
              r22 = r8;
              r8 = Reflect.apply(r12, r25, [r24, r23, r22, r21]);
              r7 = 5;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 729:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 748:
              handler = 1779;
              r7 = r1[0];
              r8 = r7[1];
              if (r8) { block = 787; continue; }
              r9 = r1[1];
              r8 = r9[2];
              if (r8) { block = 776; continue; }
              r8 = [];
              block = 785; continue;
            case 776:
              handler = 1779;
              r9 = r9[2];
              r8 = r9.items;
            case 785:
              handler = 1779;
              block = 796; continue;
            case 787:
              handler = 1779;
              r7 = r7[1];
              r8 = r7.items;
            case 796:
              handler = 1779;
              r7 = r1[0];
              r7[3] = r8;
              r9 = r7[2];
              r8 = r7[3];
              if (r9 === r8) { block = 989; continue; }
              r8 = r1[1];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r9.saveConversationCache;
              r8 = r8.p;
              r9 = r8[2];
              r9 = r9.api;
              r10 = r9.session;
              r9 = r8[0];
              r8 = {items: null, hasMore: null};
              r14 = r7[2];
              r8.items = r14;
              r7 = r7[1];
              r14 = false;
              if (!r7) { block = 909; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r14 = r7.hasMore;
            case 909:
              handler = 1779;
              if (r14) { block = 932; continue; }
              r7 = r1[1];
              r7 = r7[4];
              r15 = r7.hasMore;
              r7 = true;
              r14 = r15 === r7;
            case 932:
              handler = 1779;
              r7 = r1[1];
              r8.hasMore = r14;
              r21 = r7[0];
              r25 = void 0;
              r24 = r10;
              r23 = r9;
              r22 = r8;
              r8 = Reflect.apply(r12, r25, [r24, r23, r22, r21]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 989:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 1008:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 1027:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1046:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1055:
              handler = 1779;
              if (r3 === r5) { block = 1124; continue; }
              if (r3 === r4) { block = 1105; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r8 = r7[0];
              r7 = "fallback";
              if (r8 === r7) { block = 1510; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 1105:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1124:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1133:
              handler = 1779;
              if (r3 === r5) { block = 1179; continue; }
              if (r3 === r4) { block = 1160; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1160:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1179:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1188:
              handler = 1779;
              r5 = 1;
              if (r3 === r5) { block = 1770; continue; }
              if (r3 === r4) { block = 1751; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r12 = void 0;
              r8[0] = r12;
              r8[1] = r12;
              r8[2] = r12;
              r8[3] = r12;
              r8[4] = r12;
              r9 = r7.p.p;
              r10 = r9[0];
              r8 = r9[1];
              r8 = r8[6];
              r8 = Reflect.apply(r10, r12, [r8]);
              r15 = r8.isConversationCacheGenerationCurrent;
              r8 = r7.p;
              r10 = r8[2];
              r10 = r10.api;
              r14 = r10.session;
              r13 = r8[0];
              r10 = r7[0];
              r10 = Reflect.apply(r15, r12, [r14, r13, r10]);
              if (r10) { block = 1326; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1326:
              handler = 1779;
              r10 = r8[2];
              r13 = r10.facts;
              r10 = r13.openSession;
              r13 = Reflect.apply(r10, r13, []);
              r10 = r8[0];
              if (r13 === r10) { block = 1732; continue; }
              r10 = r7[4];
              r10 = r10.resyncRequired;
              r14 = true;
              if (r10 === r14) { block = 1572; continue; }
              r10 = r7[2];
              if (r10) { block = 1510; continue; }
              r13 = r7[1];
              r10 = null;
              if (r13 === r10) { block = 1510; continue; }
              r10 = r7[6];
              if (!(r10 > r11)) { block = 1510; continue; }
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r12, [r10]);
              r18 = r10.appendConversationCacheTail;
              r10 = r8[2];
              r10 = r10.api;
              r24 = r10.session;
              r23 = r8[0];
              r22 = r7[5];
              r10 = r7[4];
              r10 = r10.hasMore;
              r20 = r7[0];
              r11 = r7[4];
              r19 = r11.toolResults;
              r21 = r10 === r14;
              r25 = void 0;
              r11 = Reflect.apply(r18, r25, [r24, r23, r22, r21, r20, r19]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 1510:
              handler = 1779;
              r10 = r1[1];
              r11 = r10.p;
              r15 = r11[2];
              r13 = r15.latestWindow;
              r11 = r11[0];
              r10 = r10[2];
              r11 = Reflect.apply(r13, r15, [r11, r10]);
              r1[2] = r6;
              r10 = 1;
              r2 = r10;
              r1[3] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 1572:
              handler = 1779;
              r10 = r8[2];
              r11 = r10.facts;
              r10 = r11.openSession;
              r11 = Reflect.apply(r10, r11, []);
              r10 = r8[0];
              if (r11 === r10) { block = 1713; continue; }
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.saveConversationCache;
              r9 = r8[2];
              r9 = r9.api;
              r24 = r9.session;
              r23 = r8[0];
              r8 = {items: null, hasMore: null};
              r13 = r7[5];
              r8.items = r13;
              r13 = r7[4];
              r13 = r13.hasMore;
              r13 = r13 === r14;
              r8.hasMore = r13;
              r21 = r7[0];
              r25 = void 0;
              r22 = r8;
              r7 = Reflect.apply(r11, r25, [r24, r23, r22, r21]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1713:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1732:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1751:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1770:
              handler = 1779;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1779:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1790:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1825; continue; }
              if (r3 === r4) { block = 1813; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1813:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1825:
              handler = -1;
              throw r0;
            case 1827:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make2162(void 0);
};
