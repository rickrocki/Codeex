// Metro 2925 · useAgentTeam
module.exports = function(H) {
  // F2926
  function make2926(env) {
    return H.capture(function module2925(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAgentTeam = make18777(scope);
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
      scope[4] = 15000;
      scope[5] = 5000;
      const value6 = [2000, 5000, 10000, 20000, 30000];
      scope[6] = value6;
      return void 0;
    }, env);
  }

  // F18777 · useAgentTeam
  function make18777(env) {
    return H.capture(function useAgentTeam(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r16 = env;
      r6 = H.scope(env);
      r23 = arg1;
      r6[0] = r23;
      r21 = arg2;
      r6[1] = r21;
      r18 = arg4;
      r6[2] = r18;
      r19 = arg5;
      r6[3] = r19;
      r14 = r16[3];
      r8 = r14.useState;
      r7 = {entries: null, parentAvailable: true};
      r9 = [];
      r7.entries = r9;
      r1 = void 0;
      r8 = Reflect.apply(r8, r1, [r7]);
      r10 = r8;
      r7 = H.begin(r10);
      r8 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r8 = r7;
      r2 = r8 === r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r6[4] = r9;
      if (!(r2)) {
        H.close(r7, false);
      }
      r15 = r8.entries;
      r9 = r14.useRef;
      r7 = {api: null, sessionId: null};
      r7.api = r23;
      r7.sessionId = r21;
      r9 = Reflect.apply(r9, r1, [r7]);
      r6[5] = r9;
      r7 = {api: null, sessionId: null};
      r7.api = r23;
      r7.sessionId = r21;
      r9.current = r7;
      r7 = r14.useState;
      r2 = true;
      r7 = Reflect.apply(r7, r1, [r2]);
      r11 = r7;
      r9 = H.begin(r11);
      r7 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r7 = r9;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r4 = r12 === r1;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r11;
          r2 = r4;
        }
      }
      r6[6] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r10 = r14.useState;
      r9 = [];
      r10 = Reflect.apply(r10, r1, [r9]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r10;
      }
      r6[7] = r13;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r4 = r12 === r1;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r11;
          r2 = r4;
        }
      }
      r6[8] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r14.useState;
      r4 = null;
      r10 = Reflect.apply(r9, r1, [r4]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r20 = void 0;
      if (!(r2)) {
        r20 = r10;
      }
      r6[9] = r20;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[10] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r10 = r14.useRef;
      r9 = {api: null, sessionId: null};
      r9.api = r23;
      r9.sessionId = r21;
      r10 = Reflect.apply(r10, r1, [r9]);
      r6[11] = r10;
      r9 = {api: null, sessionId: null};
      r9.api = r23;
      r9.sessionId = r21;
      r10.current = r9;
      r12 = r14.useCallback;
      r10 = r16[2];
      r11 = r10.default;
      r9 = make29678(r6);
      r11 = Reflect.apply(r11, r1, [r9]);
      r9 = [];
      r9[0] = r23;
      r9[1] = r21;
      r9 = Reflect.apply(r12, r1, [r11, r9]);
      r6[12] = r9;
      r11 = r14.useRef;
      r11 = Reflect.apply(r11, r1, [r9]);
      r6[13] = r11;
      r11.current = r9;
      r12 = r14.useEffect;
      r11 = [];
      r11[0] = r9;
      r9 = make29679(r6);
      r9 = Reflect.apply(r12, r1, [r9, r11]);
      r12 = r14.useMemo;
      r11 = [];
      r11[0] = r23;
      r9 = make29680(r6);
      r11 = Reflect.apply(r12, r1, [r9, r11]);
      r6[14] = r11;
      r12 = r14.useState;
      r9 = make29681(r6);
      r9 = Reflect.apply(r12, r1, [r9]);
      r22 = r9;
      r12 = H.begin(r22);
      r9 = r22;
      step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
      r9 = r12;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r17;
      }
      r6[15] = r9;
      r17 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r22 = step.value; } else { r12 = r22 = void 0; };
        r24 = r12;
        r3 = r24 === r1;
        r17 = void 0;
        r2 = r3;
        if (!(r3)) {
          r17 = r22;
          r2 = r3;
        }
      }
      r6[16] = r17;
      if (!(r2)) {
        H.close(r12, false);
      }
      r17 = arg3;
      r22 = r14.useEffect;
      r12 = [];
      r12[0] = r20;
      r12[1] = r11;
      r11 = make29682(r6);
      r11 = Reflect.apply(r22, r1, [r11, r12]);
      r12 = r14.useMemo;
      r11 = [];
      r11[0] = r13;
      r11[1] = r20;
      r11[2] = r9;
      r11[3] = r21;
      r9 = make29683(r6);
      r11 = Reflect.apply(r12, r1, [r9, r11]);
      r6[17] = r11;
      r13 = r14.useMemo;
      r12 = [];
      r12[0] = r11;
      r9 = make29684(r6);
      r13 = Reflect.apply(r13, r1, [r9, r12]);
      r22 = r14.useEffect;
      r12 = [];
      r12[0] = r23;
      r12[1] = r21;
      r9 = make29685(r6);
      r9 = Reflect.apply(r22, r1, [r9, r12]);
      r9 = r14.useRef;
      r9 = Reflect.apply(r9, r1, [r4]);
      r6[18] = r9;
      r22 = r14.useCallback;
      r12 = r10.default;
      r10 = make29686(r6);
      r12 = Reflect.apply(r12, r1, [r10]);
      r10 = [];
      r10[0] = r23;
      r10[1] = r21;
      r23 = Reflect.apply(r22, r1, [r12, r10]);
      r6[19] = r23;
      r9.current = r23;
      r12 = r16[0];
      r10 = r16[1];
      r9 = r10[5];
      r9 = Reflect.apply(r12, r1, [r9]);
      r9 = r9.readTeamProjection;
      r9 = Reflect.apply(r9, r1, [r17]);
      r17 = r11.size;
      r0 = 0;
      r2 = r17 > r0;
      if (!(r2)) {
        r17 = r15.length;
        r2 = r17 > r0;
      }
      r17 = globalThis;
      r17 = H.globalValue("Boolean");
      r17 = Reflect.apply(r17, r1, [r21]);
      r6[20] = r17;
      r24 = r14.useMemo;
      r22 = [];
      r22[0] = r11;
      r21 = make29687(r6);
      r24 = Reflect.apply(r24, r1, [r21, r22]);
      r6[21] = r24;
      r21 = r14.useRef;
      r21 = Reflect.apply(r21, r1, [r4]);
      r6[22] = r21;
      r22 = r14.useEffect;
      r21 = [];
      r21[0] = r24;
      r21[1] = r23;
      r21[2] = r19;
      r21[3] = r17;
      r19 = make29688(r6);
      r19 = Reflect.apply(r22, r1, [r19, r21]);
      r19 = r9 !== r4;
      if (r19) {
        r19 = r17;
      }
      if (r19) {
        r21 = r10[5];
        r21 = Reflect.apply(r12, r1, [r21]);
        r21 = r21.teamBusy;
        r19 = Reflect.apply(r21, r1, [r9]);
      }
      r3 = false;
      r20 = r20 !== r3;
      if (r20) {
        r21 = r11.size;
        r21 = r21 > r0;
        if (!(r21)) {
          r21 = r18;
        }
        if (!(r21)) {
          r21 = r19;
        }
        r20 = r21;
      }
      r21 = r10[6];
      r21 = Reflect.apply(r12, r1, [r21]);
      r23 = r21.useLiveInterval;
      r3 = 0;
      if (r20) {
        r3 = r16[5];
      }
      r21 = arg6;
      r22 = "agent-team-children";
      r20 = make29689(r6);
      r20 = Reflect.apply(r23, r1, [r3, r20, r22]);
      r20 = r14.useRef;
      r20 = Reflect.apply(r20, r1, [r21]);
      r6[23] = r20;
      r20.current = r21;
      r20 = r10[6];
      r20 = Reflect.apply(r12, r1, [r20]);
      r20 = r20.useLiveInterval;
      r3 = 0;
      if (r19) {
        r3 = r16[4];
      }
      r19 = "agent-team-projection";
      r16 = make29690(r6);
      r16 = Reflect.apply(r20, r1, [r3, r16, r19]);
      r16 = r14.useRef;
      r16 = Reflect.apply(r16, r1, [r18]);
      r6[24] = r16;
      r16 = r14.useEffect;
      r14 = [];
      r14[0] = r18;
      r14[1] = r17;
      r6 = make29691(r6);
      r6 = Reflect.apply(r16, r1, [r6, r14]);
      r6 = r10[5];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.readCatalogMembers;
      r6 = Reflect.apply(r6, r1, [r15, r8]);
      r14 = r15.filter;
      r8 = make29692(r1);
      r14 = Reflect.apply(r14, r15, [r8]);
      r8 = r10[5];
      r8 = Reflect.apply(r12, r1, [r8]);
      r8 = r8.readListMembers;
      r15 = Reflect.apply(r8, r1, [r11]);
      if (!(r9 === r4)) {
        r8 = r9.members;
        r8 = r8.length;
        r16 = r9;
        if (!(r8 > r0)) {
          r8 = {};
          r27 = r8;
          r26 = r9;
          r9 = H.spread(r27, r26);
          r17 = r6.length;
          r9 = r15;
          if (!(!(r17 > r0))) {
            r9 = r6;
          }
          H.own(r8, "members", r9);
          r16 = r8;
        }
        r8 = r10[5];
        r8 = Reflect.apply(r12, r1, [r8]);
        r9 = r8.mergeMemberStatus;
        r8 = {};
        r27 = r8;
        r26 = r16;
        r16 = H.spread(r27, r26);
        H.own(r8, "diagnostics", r14);
        r9 = Reflect.apply(r9, r1, [r8, r13]);
      } else {
        r9 = null;
        if (r2) {
          r8 = r10[5];
          r8 = Reflect.apply(r12, r1, [r8]);
          r8 = r8.mergeMemberStatus;
          r16 = r6.length;
          if (!(!(r16 > r0))) {
            r15 = r6;
          }
          r6 = {kind: "subagents", enabled: false, members: null, tasks: null, diagnostics: null};
          r6.members = r15;
          r15 = [];
          r6.tasks = r15;
          r6.diagnostics = r14;
          r9 = Reflect.apply(r8, r1, [r6, r13]);
        }
      }
      r6 = r10[5];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.teamHasContent;
      r8 = Reflect.apply(r6, r1, [r9]);
      r6 = {team: null, parentAvailable: null};
      if (!(r8)) {
        r6.parentAvailable = r7;
        return r6;
      }
      r8 = {};
      r27 = r8;
      r26 = r9;
      r13 = H.spread(r27, r26);
      r10 = r10[5];
      r10 = Reflect.apply(r12, r1, [r10]);
      r10 = r10.fillMemberTitles;
      r9 = r9.members;
      r9 = Reflect.apply(r10, r1, [r9, r11]);
      H.own(r8, "members", r9);
      r6.team = r8;
      r6.parentAvailable = r7;
      return r6;
    }, env);
  }

  // F29678
  function make29678(env) {
    return H.capture(function fn29678() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make35454(scope));
    }, env);
  }

  // F29679
  function make29679(env) {
    return H.capture(function fn29679() {
      const value = env[8];
      const value2 = [];
      value(value2);
      const value3 = env[10];
      value3(null);
      const value4 = env[12];
      value4();
      return void 0;
    }, env);
  }

  // F29680
  function make29680(env) {
    return H.capture(function fn29680() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = env[0];
      return get_getSessionStore(value5);
    }, env);
  }

  // F29681
  function make29681(env) {
    return H.capture(function fn29681() {
      const value = env[14];
      const get_getSnapshot = value.getSnapshot;
      const value2 = Reflect.apply(get_getSnapshot, value, []);
      return value2.items;
    }, env);
  }

  // F29682
  function make29682(env) {
    return H.capture(function fn29682() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[9];
      r0 = false;
      if (!(!(r2 === r0))) {
        r4 = r1[16];
        r3 = r1[14];
        r2 = r3.getSnapshot;
        r2 = Reflect.apply(r2, r3, []);
        r2 = r2.items;
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r3.subscribe;
        r1 = make35455(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29683
  function make29683(env) {
    return H.capture(function fn29683() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r7 = void 0;
              r8 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r18 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r2 = r9[9];
              r1 = false;
              if (r2 === r1) { block = 46; continue; }
              r1 = r9[7];
              block = 50; continue;
            case 46:
              handler = -1;
              r1 = r9[15];
            case 50:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = null;
              r4 = "completed";
              r3 = true;
              r1 = "subagent";
            case 68:
              handler = -1;
              r10 = r6;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r7) { block = 259; continue; }
              handler = 252;
              r8 = r10;
              if (!r10) { block = 247; continue; }
              r10 = r8;
              r10 = r10.origin;
              if (!(r10 === r1)) { block = 247; continue; }
              r10 = r8;
              r11 = r10.parentSessionId;
              r10 = r9[1];
              if (!(r11 === r10)) { block = 247; continue; }
              r12 = r0.set;
              r13 = r8;
              r11 = r13.sessionId;
              r10 = {title: null, running: null, completed: null, endedAt: null};
              r14 = r13.title;
              r10.title = r14;
              r14 = r13.running;
              r14 = r14 === r3;
              r10.running = r14;
              r14 = r13.lastTurn;
              r15 = r14 == r5;
              r13 = void 0;
              if (r15) { block = 192; continue; }
              r13 = r14.status;
            case 192:
              handler = 252;
              r13 = r13 === r4;
              r10.completed = r13;
              r13 = r8;
              r14 = r13.lastTurn;
              r15 = r14 == r5;
              r13 = void 0;
              if (r15) { block = 224; continue; }
              r13 = r14.endedAt;
            case 224:
              handler = 252;
              if (!(r13 == r5)) { block = 237; continue; }
              r14 = r8;
              r13 = r14.updatedAt;
            case 237:
              handler = 252;
              r10.endedAt = r13;
              r10 = Reflect.apply(r12, r0, [r11, r10]);
            case 247:
              handler = 252;
              block = 68; continue;
            case 252:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 259:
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

  // F29684
  function make29684(env) {
    return H.capture(function fn29684() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r15 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = env;
              r1 = r1[17];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "running";
              r1 = "completed";
            case 50:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 174; continue; }
              handler = 167;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 92; continue; }
              r10 = r12;
            case 92:
              handler = 167;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 125; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 125; continue; }
              r10 = r12;
              r9 = r11;
            case 125:
              handler = 167;
              r6 = r10;
              if (r9) { block = 134; continue; }
              H.close(r8, false);
            case 134:
              handler = 167;
              r10 = r0.set;
              r9 = r7;
              r8 = r6;
              r11 = r8.running;
              r8 = r1;
              if (!r11) { block = 159; continue; }
              r8 = r3;
            case 159:
              handler = 167;
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              block = 50; continue;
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

  // F29685
  function make29685(env) {
    return H.capture(function fn29685() {
      const value = env[4];
      const value2 = {entries: null, parentAvailable: true};
      const value3 = [];
      value2.entries = value3;
      value(value2);
      const value4 = env[6];
      value4(true);
      const value5 = env[22];
      value5.current = null;
      return void 0;
    }, env);
  }

  // F29686
  function make29686(env) {
    return H.capture(function fn29686() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35456(scope));
    }, env);
  }

  // F29687
  function make29687(env) {
    return H.capture(function fn29687() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[17];
      const get_keys = value.keys;
      const value2 = Reflect.apply(get_keys, value, []);
      const value3 = Reflect.apply(get_from, global_Array, [value2]);
      const get_sort = value3.sort;
      const value4 = Reflect.apply(get_sort, value3, []);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["|"]);
    }, env);
  }

  // F29688
  function make29688(env) {
    return H.capture(function fn29688() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[3];
            if (!r3) { block = 17; continue; }
            r3 = r2[20];
            if (r3) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r3 = r2[22];
            r3 = r3.current;
            r2 = r2[21];
            if (r3 === r2) { block = 109; continue; }
            r2 = H.scope(env);
            r1 = false;
            r2[0] = r1;
            r3 = H.scope(r2);
            r1 = void 0;
            r3[0] = r1;
            r4 = env.p;
            r4 = r4[2];
            r5 = r4.default;
            r4 = make37938(r3);
            r4 = Reflect.apply(r5, r1, [r4]);
            r3[0] = r4;
            r3 = make37939(r3);
            r2[2] = r3;
            r0 = 0;
            r3 = Reflect.apply(r3, r1, [r0]);
            r2 = make35457(r2);
            return r2;
          case 109:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29689
  function make29689(env) {
    return H.capture(function fn29689() {
      const value = env[13];
      const get_current = value.current;
      Reflect.apply(get_current, value, []);
      return void 0;
    }, env);
  }

  // F29690
  function make29690(env) {
    return H.capture(function fn29690() {
      const value = env[23];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F29691
  function make29691(env) {
    return H.capture(function fn29691() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[24];
      r3 = r2.current;
      if (r3) {
        r3 = r1[2];
        if (!(r3)) {
          r3 = r1[20];
          if (r3) {
            r4 = r1[18];
            r3 = r4.current;
            r0 = null;
            if (!(r3 == r0)) {
              r3 = Reflect.apply(r3, r4, []);
            }
            r4 = r1[13];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, []);
            r4 = r1[23];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, []);
          }
        }
      }
      r1 = r1[2];
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29692
  function make29692(env) {
    return H.capture(function fn29692(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "diagnostic";
    }, env);
  }

  // F35454 · ?anon_0_
  function make35454(env) {
    return H.capture(function fn35454() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 471; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = true;
              if (r6 === r7) { block = 437; continue; }
            case 51:
              handler = 409;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 279; continue; }
              if (r5 === r6) { block = 238; continue; }
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 206; continue; }
              r12 = r1[0];
              r6 = r1[1];
              r12[0] = r0;
              r12 = r6[11];
              r12 = r12.current;
              r12 = r12.api;
              r6 = r6[0];
              if (!(r12 === r6)) { block = 183; continue; }
              r6 = r1[1];
              r12 = r6[11];
              r12 = r12.current;
              r12 = r12.sessionId;
              r6 = r6[1];
              if (!(r12 === r6)) { block = 183; continue; }
              r6 = r1[0];
              r12 = r1[1];
              r13 = r12[10];
              r13 = Reflect.apply(r13, r9, [r8]);
              r12 = r12[8];
              r6 = r6[0];
              r6 = Reflect.apply(r12, r9, [r6]);
              r1[2] = r11;
              block = 260; continue;
            case 183:
              handler = 409;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 206:
              handler = 409;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 229:
              handler = 409;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 238:
              handler = 409;
              r6 = r1[1];
              r1[2] = r11;
              r12 = r6[10];
              r6 = make37937(r9);
              r6 = Reflect.apply(r12, r9, [r6]);
            case 260:
              handler = 409;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 279:
              handler = 409;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6 = r10[1];
              if (r6) { block = 331; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 331:
              handler = 409;
              r1[2] = r5;
              r13 = r10[0];
              r12 = r13.sessionChildren;
              r6 = r10[1];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 381:
              handler = 409;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 400:
              handler = 409;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 409:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 428; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 428:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 437:
              handler = -1;
              if (r3 === r5) { block = 469; continue; }
              if (r3 === r4) { block = 457; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 457:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 469:
              handler = -1;
              throw r0;
            case 471:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35455
  function make35455(env) {
    return H.capture(function fn35455() {
      const value = env[16];
      const value2 = env[14];
      const get_getSnapshot = value2.getSnapshot;
      const value3 = Reflect.apply(get_getSnapshot, value2, []);
      const get_items = value3.items;
      return value(get_items);
    }, env);
  }

  // F35456 · ?anon_0_
  function make35456(env) {
    return H.capture(function fn35456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 586; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 552; continue; }
            case 49:
              handler = 524;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 357; continue; }
              if (r5 === r6) { block = 267; continue; }
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 235; continue; }
              r11 = r1[0];
              r12 = r1[1];
              r6 = r1[2];
              r11 = Reflect.apply(r11, r9, [r0]);
              r12[0] = r11;
              r11 = r6[5];
              r11 = r11.current;
              r11 = r11.api;
              r6 = r6[0];
              if (!(r11 === r6)) { block = 216; continue; }
              r6 = r1[2];
              r11 = r6[5];
              r11 = r11.current;
              r11 = r11.sessionId;
              r6 = r6[1];
              if (!(r11 === r6)) { block = 216; continue; }
              r6 = r1[1];
              r11 = r1[2];
              r13 = r11[4];
              r12 = r6[0];
              r12 = Reflect.apply(r13, r9, [r12]);
              r11 = r11[6];
              r6 = r6[0];
              r6 = r6.parentAvailable;
              r6 = Reflect.apply(r11, r9, [r6]);
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 216:
              handler = 524;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 235:
              handler = 524;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 524;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 267:
              handler = 524;
              r6 = r1[2];
              r1[3] = r10;
              r11 = r6[5];
              r11 = r11.current;
              r11 = r11.api;
              r6 = r6[0];
              if (!(r11 === r6)) { block = 342; continue; }
              r6 = r1[2];
              r11 = r6[5];
              r11 = r11.current;
              r11 = r11.sessionId;
              r6 = r6[1];
              if (!(r11 === r6)) { block = 342; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 342:
              handler = 524;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 357:
              handler = 524;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 496; continue; }
              r1[2] = r8;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r9;
              r6 = r8[1];
              if (r6) { block = 415; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 415:
              handler = 524;
              r1[3] = r5;
              r6 = r8.p;
              r11 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r11, r9, [r6]);
              r6 = r6.readSubagentList;
              r1[0] = r6;
              r12 = r8[0];
              r11 = r12.subagents;
              r6 = r8[1];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 496:
              handler = 524;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 515:
              handler = 524;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 524:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 543; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 543:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 552:
              handler = -1;
              if (r3 === r5) { block = 584; continue; }
              if (r3 === r4) { block = 572; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 572:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 584:
              handler = -1;
              throw r0;
            case 586:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35457
  function make35457(env) {
    return H.capture(function fn35457() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37937
  function make37937(env) {
    return H.capture(function fn37937(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = true;
      r1 = false;
      if (!(!(r2 === r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F37938
  function make37938(env) {
    return H.capture(function fn37938(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38773(scope));
    }, env);
  }

  // F37939 · attempt
  function make37939(env) {
    return H.capture(function attempt(arg1) {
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

  // F38773 · ?anon_0_
  function make38773(env) {
    return H.capture(function fn38773(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 453; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 416; continue; }
              handler = 405;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 287; continue; }
              r15 = 1;
              if (r3 === r15) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r7[1] = r0;
              r8 = r5.p;
              r9 = r8[0];
              if (r9) { block = 240; continue; }
              r9 = r7[1];
              if (r9) { block = 203; continue; }
              r9 = r5.p.p.p;
              r11 = r9[6];
              r9 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.min;
              r12 = r7[0];
              r10 = r11.length;
              r10 = r10 - r15;
              r10 = Reflect.apply(r13, r14, [r12, r10]);
              r10 = r11[r10];
              r7[2] = r10;
              r11 = H.globalValue("setTimeout");
              r10 = r7[2];
              r9 = void 0;
              r7 = make39151(r7);
              r7 = Reflect.apply(r11, r9, [r7, r10]);
              r8[1] = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 203:
              handler = 405;
              r5 = r5.p.p;
              r7 = r5[22];
              r5 = r5[21];
              r7.current = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 240:
              handler = 405;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 259:
              handler = 405;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 405;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 287:
              handler = 405;
              r5 = 1;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 377; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = r7.p;
              r9 = H.scope(r8);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7.p.p;
              r7 = r7[19];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 377:
              handler = 405;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 396:
              handler = 405;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 405:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 416:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 439; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 439:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 451:
              handler = -1;
              throw r0;
            case 453:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39151
  function make39151(env) {
    return H.capture(function fn39151() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const value3 = value2 + 1;
      value(value3);
      return void 0;
    }, env);
  }

  return make2926(void 0);
};
