// Metro 2465 · useLiveActivity
module.exports = function(H) {
  // F2466
  function make2466(env) {
    return H.capture(function module2465(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make17001(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.resolveLiveStage = make17000(scope);
      exports.useLiveActivity = make17002(scope);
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
      const value6 = dependencies[3];
      metroRequire(value6);
      scope[4] = 5000;
      const value7 = ["start", "tool", "answer", "done"];
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F17000 · resolveLiveStage
  function make17000(env) {
    return H.capture(function resolveLiveStage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = r1.running;
            if (r3) { block = 65; continue; }
            r3 = r1.pending;
            if (r3) { block = 65; continue; }
            r3 = {stageKey: "done", stageIndex: null, stageTotal: null};
            r4 = r2[5];
            r6 = r4.indexOf;
            r5 = "done";
            r5 = Reflect.apply(r6, r4, [r5]);
            r3.stageIndex = r5;
            r4 = r4.length;
            r3.stageTotal = r4;
            return r3;
          case 65:
            r1 = r1.steps;
            r3 = r1.length;
            r0 = 0;
            if (r3 === r0) { block = 218; continue; }
            r3 = r1.length;
            r0 = 1;
            r0 = r3 - r0;
            r1 = r1[r0];
            r1 = r1.step;
            r3 = r1.kind;
            r6 = "tool";
            if (!(r3 === r6)) { block = 133; continue; }
            r3 = r1.state;
            r1 = "running";
            if (r3 === r1) { block = 176; continue; }
          case 133:
            r1 = {stageKey: "answer", stageIndex: null, stageTotal: null};
            r3 = r2[5];
            r5 = r3.indexOf;
            r4 = "answer";
            r4 = Reflect.apply(r5, r3, [r4]);
            r1.stageIndex = r4;
            r3 = r3.length;
            r1.stageTotal = r3;
            block = 216; continue;
          case 176:
            r3 = {stageKey: "tool", stageIndex: null, stageTotal: null};
            r4 = r2[5];
            r5 = r4.indexOf;
            r5 = Reflect.apply(r5, r4, [r6]);
            r3.stageIndex = r5;
            r4 = r4.length;
            r3.stageTotal = r4;
            r1 = r3;
          case 216:
            return r1;
          case 218:
            r1 = {stageKey: "start", stageIndex: null, stageTotal: null};
            r2 = r2[5];
            r4 = r2.indexOf;
            r3 = "start";
            r3 = Reflect.apply(r4, r2, [r3]);
            r1.stageIndex = r3;
            r2 = r2.length;
            r1.stageTotal = r2;
            return r1;
        }
      }
    }, env);
  }

  // F17001 · awaySessionsOf
  function make17001(env) {
    return H.capture(function awaySessionsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r2 = arg1;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = [];
              if (r2) { block = 27; continue; }
              return r0;
            case 27:
              handler = -1;
              r1 = r2.values;
              r1 = Reflect.apply(r1, r2, []);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 44:
              handler = -1;
              r11 = r3;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r4) { block = 331; continue; }
              handler = 324;
              r9 = r12;
              r13 = r10[0];
              r11 = r10[1];
              r11 = r11[6];
              r11 = Reflect.apply(r13, r4, [r11]);
              r11 = r11.getSessionStore;
              r12 = Reflect.apply(r11, r4, [r12]);
              r8 = r12;
              r11 = r12.isSuspended;
              r11 = Reflect.apply(r11, r12, []);
              if (r11) { block = 319; continue; }
              r11 = r9;
              r11 = r11.session;
              r11 = r11.clockSkewMs;
              if (r11) { block = 130; continue; }
              r11 = 0;
            case 130:
              handler = 324;
              r7 = r11;
              r12 = r8;
              r11 = r12.getSnapshot;
              r11 = Reflect.apply(r11, r12, []);
              r13 = r11.items;
              r11 = r13;
              r12 = H.begin(r11);
            case 157:
              handler = 324;
              r13 = r11;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              if (r13 === r4) { block = 314; continue; }
              handler = 307;
              r13 = r16.lastTurn;
              r6 = r13;
              r15 = r8;
              r14 = r15.decorateSession;
              r5 = Reflect.apply(r14, r15, [r16]);
              r14 = r0.push;
              if (!r13) { block = 212; continue; }
              r13 = r7;
              if (!(r13 === r1)) { block = 217; continue; }
            case 212:
              handler = 307;
              r13 = r5;
              block = 297; continue;
            case 217:
              handler = 307;
              r15 = {};
              r20 = r5;
              r21 = r15;
              r16 = H.spread(r21, r20);
              r16 = {};
              r17 = r6;
              r21 = r16;
              r20 = r17;
              r18 = H.spread(r21, r20);
              r19 = r10[0];
              r18 = r10[1];
              r18 = r18[7];
              r18 = Reflect.apply(r19, r4, [r18]);
              r19 = r18.hostToLocal;
              r18 = r17.endedAt;
              r17 = r7;
              r17 = Reflect.apply(r19, r4, [r18, r17]);
              H.own(r16, "endedAt", r17);
              H.own(r15, "lastTurn", r16);
              r13 = r15;
            case 297:
              handler = 307;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 157; continue;
            case 307:
              handler = 324;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 314:
              handler = 324;
              block = 44; continue;
            case 319:
              handler = 324;
              block = 44; continue;
            case 324:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 331:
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

  // F17002 · useLiveActivity
  function make17002(env) {
    return H.capture(function useLiveActivity(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = H.scope(env);
      r10 = arg1;
      r5[0] = r10;
      r8 = arguments[3];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = true;
      }
      r7 = env;
      r11 = arg3;
      r5[1] = r8;
      r5[2] = r1;
      r5[3] = r1;
      r5[4] = r1;
      r5[5] = r1;
      r5[6] = r1;
      r5[7] = r1;
      r6 = r7[3];
      r4 = r6.useRef;
      r9 = "";
      r4 = Reflect.apply(r4, r1, [r9]);
      r4 = r6.useRef;
      r4 = Reflect.apply(r4, r1, [r11]);
      r4.current = r11;
      r4 = r6.useState;
      r4 = Reflect.apply(r4, r1, [r9]);
      r12 = r4;
      r9 = H.begin(r12);
      r4 = r12;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r4 = r9;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r11;
      }
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r1;
        r11 = void 0;
        r2 = r3;
        if (!(r3)) {
          r11 = r12;
          r2 = r3;
        }
      }
      r5[2] = r11;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = arg2;
      r11 = r6.useRef;
      r2 = null;
      r11 = Reflect.apply(r11, r1, [r2]);
      r5[3] = r11;
      r11 = r6.useRef;
      r11 = Reflect.apply(r11, r1, [r2]);
      r5[4] = r11;
      r11 = r6.useRef;
      r0 = 0;
      r11 = Reflect.apply(r11, r1, [r0]);
      r5[5] = r11;
      r11 = r7[0];
      r7 = r7[1];
      r12 = r7[9];
      r12 = Reflect.apply(r11, r1, [r12]);
      r12 = r12.useT;
      r13 = Reflect.apply(r12, r1, []);
      r12 = r6.useRef;
      r12 = Reflect.apply(r12, r1, [r13]);
      r5[6] = r12;
      r12.current = r13;
      r14 = r6.useRef;
      r12 = globalThis;
      r13 = H.globalValue("Map");
      r15 = void 0;
      r19 = r15;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r15;
      r13 = Reflect.apply(r14, r1, [r13]);
      r13 = r6.useRef;
      r13 = Reflect.apply(r13, r1, [r2]);
      r14 = r6.useRef;
      r13 = H.globalValue("Map");
      r15 = void 0;
      r19 = r15;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r15;
      r13 = Reflect.apply(r14, r1, [r13]);
      r14 = r6.useRef;
      r13 = H.globalValue("Map");
      r15 = void 0;
      r19 = r15;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r15;
      r13 = Reflect.apply(r14, r1, [r13]);
      r14 = r6.useRef;
      r13 = H.globalValue("Map");
      r15 = void 0;
      r19 = r15;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r15;
      r13 = Reflect.apply(r14, r1, [r13]);
      r13 = r6.useRef;
      r13 = Reflect.apply(r13, r1, [r0]);
      r13 = r6.useRef;
      r12 = H.globalValue("Set");
      r14 = void 0;
      r19 = r14;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r14;
      r12 = Reflect.apply(r13, r1, [r12]);
      r12 = r6.useRef;
      r12 = Reflect.apply(r12, r1, [r0]);
      r12 = r6.useRef;
      r12 = Reflect.apply(r12, r1, [r2]);
      r5[7] = r12;
      r7 = r7[10];
      r7 = Reflect.apply(r11, r1, [r7]);
      r12 = r7.useAppInterval;
      r11 = "live-activity-sample";
      r7 = make27404(r5);
      r7 = Reflect.apply(r12, r1, [r0, r7, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r10;
      r7 = make27405(r5);
      r7 = Reflect.apply(r12, r1, [r7, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r7 = make27406(r5);
      r7 = Reflect.apply(r12, r1, [r7, r11]);
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r10;
      r6[1] = r9;
      r6[2] = r8;
      r5 = make27407(r5);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      return r4;
    }, env);
  }

  // F27404
  function make27404(env) {
    return H.capture(function fn27404() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[7];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27405
  function make27405(env) {
    return H.capture(function fn27405() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_onAppResume = value4.onAppResume;
      const value5 = make34272(env);
      const value6 = get_onAppResume(value5);
      scope[0] = value6;
      return make34273(scope);
    }, env);
  }

  // F27406
  function make27406(env) {
    return H.capture(function fn27406() {
      return make34274(env);
    }, env);
  }

  // F27407
  function make27407(env) {
    return H.capture(function fn27407() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.canUseLiveActivity;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r2 = r2[1];
      if (!(r2)) {
        return r0;
      }
      r2 = H.scope(r3);
      r1 = false;
      r2[0] = r1;
      r4 = make34275(r2);
      r2[1] = r4;
      r4 = globalThis;
      r5 = H.globalValue("Promise");
      r4 = r5.resolve;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r5.then;
      r3 = r3[2];
      r6 = r3.default;
      r3 = make34276(r2);
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make34277(r2);
      return r2;
    }, env);
  }

  // F34272
  function make34272(env) {
    return H.capture(function fn34272(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = env.p;
      r8 = r10[0];
      r5 = r10[1];
      r4 = r5[11];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.lastLeftBackgroundAt;
      r9 = Reflect.apply(r4, r1, []);
      r0 = 0;
      if (!(r9 <= r0)) {
        r4 = env;
        r6 = r4[5];
        r7 = r6.current;
        if (!(r9 === r7)) {
          r7 = arg1;
          r11 = r7.gapMs;
          r7 = r5[12];
          r7 = Reflect.apply(r8, r1, [r7]);
          r7 = r7.AWAY_REVIEW_MIN_GAP_MS;
          if (!(r11 < r7)) {
            r6.current = r9;
            r6 = globalThis;
            r11 = H.globalValue("Date");
            r7 = r11.now;
            r7 = Reflect.apply(r7, r11, []);
            r12 = {leftAt: null, end: null, until: null};
            r12.leftAt = r9;
            r12.end = r7;
            r2 = r10[4];
            r7 = r7 + r2;
            r12.until = r7;
            r7 = r4[3];
            r7.current = r12;
            r7 = r4[2];
            r11 = r4[0];
            r9 = r4[6];
            r9 = r9.current;
            r5 = r5[8];
            r5 = Reflect.apply(r8, r1, [r5]);
            r8 = r5.awayReviewSnapshot;
            r5 = {leftAt: null, now: null, sessions: null, text: null};
            r13 = r12.leftAt;
            r5.leftAt = r13;
            r12 = r12.end;
            r5.now = r12;
            r10 = r10[6];
            r10 = Reflect.apply(r10, r1, [r11]);
            r5.sessions = r10;
            r5.text = r9;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r4[4];
            r7 = r5.current;
            r3 = null;
            if (!(r7 === r3)) {
              r8 = H.globalValue("clearTimeout");
              r7 = r5.current;
              r7 = Reflect.apply(r8, r1, [r7]);
            }
            r6 = H.globalValue("setTimeout");
            r4 = make37545(r4);
            r4 = Reflect.apply(r6, r1, [r4, r2]);
            r5.current = r4;
            return r1;
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F34273
  function make34273(env) {
    return H.capture(function fn34273() {
      const value = env[0];
      return value();
    }, env);
  }

  // F34274
  function make34274(env) {
    return H.capture(function fn34274() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[4];
      r2 = r1.current;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34275 · push
  function make34275(env) {
    return H.capture(function push() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[0];
      r0 = void 0;
      if (!(r1)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[8];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.prepareLiveCard;
        r2 = {content: null};
        r4 = {cardPrimary: "", islandPrimary: "", device: "", done: "", status: "", runningCount: 0, pendingCount: 0, targetDevice: "", targetSession: "", targetTitle: "", tiles: null, doneTime: "", islandWord: "", islandKind: ""};
        r5 = [];
        r4.tiles = r5;
        r2.content = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F34276
  function make34276(env) {
    return H.capture(function fn34276() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37546(scope));
    }, env);
  }

  // F34277
  function make34277(env) {
    return H.capture(function fn34277() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F37545
  function make37545(env) {
    return H.capture(function fn37545() {
      const value = env[4];
      value.current = null;
      const value2 = env[3];
      value2.current = null;
      const value3 = env[2];
      value3("");
      return void 0;
    }, env);
  }

  // F37546 · ?anon_0_
  function make37546(env) {
    return H.capture(function fn37546() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 398; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 361; continue; }
              handler = 350;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 193; continue; }
              r5 = 1;
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[0];
              if (r8) { block = 146; continue; }
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.pushLiveActivityEnabledToNative;
              r5 = r5[0];
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 146:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 165:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 184:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 350;
              r5 = 1;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 322; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7[0];
              if (r9) { block = 303; continue; }
              r9 = r7[1];
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getLiveActivityEnabled;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 303:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 322:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 341:
              handler = 350;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 350:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 361:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 384; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 384:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 396:
              handler = -1;
              throw r0;
            case 398:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2466(void 0);
};
