// Metro 2926 · useChatOpeners
module.exports = function(H) {
  // F2927
  function make2927(env) {
    return H.capture(function module2926(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatOpeners = make18778(scope);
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
      return void 0;
    }, env);
  }

  // F18778 · useChatOpeners
  function make18778(env) {
    return H.capture(function useChatOpeners(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_title = arg1.title;
      scope[2] = get_title;
      const get_t = arg1.t;
      scope[3] = get_t;
      const get_notice = arg1.notice;
      scope[4] = get_notice;
      const get_onOpenSubagent = arg1.onOpenSubagent;
      scope[5] = get_onOpenSubagent;
      const get_teamParentAvailable = arg1.teamParentAvailable;
      scope[6] = get_teamParentAvailable;
      const get_bookmarkSource = arg1.bookmarkSource;
      scope[7] = get_bookmarkSource;
      scope[8] = void 0;
      const value = env[3];
      const get_useCallback = value.useCallback;
      const value2 = [];
      value2[0] = get_onOpenSubagent;
      value2[1] = get_sessionId;
      value2[2] = get_teamParentAvailable;
      const value3 = make29693(scope);
      const value4 = get_useCallback(value3, value2);
      scope[8] = value4;
      const get_useCallback2 = value.useCallback;
      const value5 = [];
      value5[0] = value4;
      const value6 = make29694(scope);
      const value7 = get_useCallback2(value6, value5);
      const get_useCallback3 = value.useCallback;
      const value8 = [];
      value8[0] = get_sessionId;
      value8[1] = get_title;
      const value9 = make29695(scope);
      const value10 = get_useCallback3(value9, value8);
      const get_useCallback4 = value.useCallback;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value11 = env[2];
      const get_default = value11.default;
      const value12 = make35458(scope2);
      const value13 = get_default(value12);
      scope2[0] = value13;
      const value14 = [];
      value14[0] = get_api;
      value14[1] = get_sessionId;
      value14[2] = get_t;
      const value15 = make35459(scope2);
      const value16 = get_useCallback4(value15, value14);
      const get_useCallback5 = value.useCallback;
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value11.default;
      const value17 = make35460(scope3);
      const value18 = get_default2(value17);
      scope3[0] = value18;
      const value19 = [];
      value19[0] = get_api;
      value19[1] = get_sessionId;
      value19[2] = get_t;
      const value20 = make35461(scope3);
      const value21 = get_useCallback5(value20, value19);
      const get_useCallback6 = value.useCallback;
      const scope4 = H.scope(scope);
      scope4[0] = void 0;
      const get_default3 = value11.default;
      const value22 = make35462(scope4);
      const value23 = get_default3(value22);
      scope4[0] = value23;
      const value24 = [];
      value24[0] = get_api;
      value24[1] = get_bookmarkSource;
      value24[2] = get_notice;
      value24[3] = get_sessionId;
      value24[4] = get_t;
      const value25 = make35463(scope4);
      const value26 = get_useCallback6(value25, value24);
      const get_useCallback7 = value.useCallback;
      const value27 = [];
      value27[0] = get_sessionId;
      const value28 = make29696(scope);
      const value29 = get_useCallback7(value28, value27);
      const value30 = {openTeamMember: null, openWorkflowMember: null, openTask: null, fetchDeliverableForCard: null, fetchDocAssetForCard: null, openChatFileLink: null, openExtension: null};
      value30.openTeamMember = value4;
      value30.openWorkflowMember = value7;
      value30.openTask = value10;
      value30.fetchDeliverableForCard = value16;
      value30.fetchDocAssetForCard = value21;
      value30.openChatFileLink = value26;
      value30.openExtension = value29;
      return value30;
    }, env);
  }

  // F29693
  function make29693(env) {
    return H.capture(function fn29693(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = r1[5];
      if (r4) {
        r7 = arg1;
        r3 = r7.mode;
        r2 = "external";
        if (!(r3 === r2)) {
          r3 = r7.id;
          r2 = r7.title;
          if (!(r2)) {
            r2 = r7.name;
          }
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[3];
          r0 = void 0;
          r5 = Reflect.apply(r6, r0, [r5]);
          r6 = r5.teamMemberAddress;
          r5 = r1[1];
          r1 = r1[6];
          r1 = Reflect.apply(r6, r0, [r7, r5, r1]);
          r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29694
  function make29694(env) {
    return H.capture(function fn29694(arg1, arg2) {
      const value = env[8];
      const value2 = {id: null, name: null, role: "teammate", status: "running"};
      value2.id = arg1;
      value2.name = arg2;
      value(value2);
      return void 0;
    }, env);
  }

  // F29695
  function make29695(env) {
    return H.capture(function fn29695(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_openTimers = value4.openTimers;
      const value5 = {taskId: null, sessionId: null, sessionTitle: null};
      const get_taskId = arg1.taskId;
      value5.taskId = get_taskId;
      const value6 = env[1];
      value5.sessionId = value6;
      const value7 = env[2];
      value5.sessionTitle = value7;
      get_openTimers(value5);
      return void 0;
    }, env);
  }

  // F29696
  function make29696(env) {
    return H.capture(function fn29696(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make35464(scope);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F35458
  function make35458(env) {
    return H.capture(function fn35458(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      const value = arguments[6];
      scope[6] = value;
      scope[10] = 0;
      scope[11] = 0;
      const value2 = H.generator(make37940(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35459
  function make35459(env) {
    return H.capture(function fn35459(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F35460
  function make35460(env) {
    return H.capture(function fn35460(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37941(scope));
    }, env);
  }

  // F35461
  function make35461(env) {
    return H.capture(function fn35461(arg1, arg2, arg3) {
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

  // F35462
  function make35462(env) {
    return H.capture(function fn35462(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make37942(scope));
    }, env);
  }

  // F35463
  function make35463(env) {
    return H.capture(function fn35463(arg1, arg2) {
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

  // F35464
  function make35464(env) {
    return H.capture(function fn35464() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37943(scope));
    }, env);
  }

  // F37940 · ?anon_0_
  function make37940(env) {
    return H.capture(function fn37940(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1444; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1407; continue; }
              handler = 1396;
              r2 = r4;
              r1[11] = r4;
              r5 = r1[10];
              r7 = 0;
              if (r7 === r5) { block = 1223; continue; }
              r7 = 1;
              if (r7 === r5) { block = 146; continue; }
              if (r3 === r7) { block = 137; continue; }
              if (r3 === r4) { block = 118; continue; }
              r5 = r1[8];
              r5[10] = r0;
              r9 = r5[10];
              r8 = null;
              if (r9 === r8) { block = 890; continue; }
              r8 = r5[10];
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 118:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 137:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 146:
              handler = 1396;
              if (r3 === r7) { block = 1214; continue; }
              if (r3 === r4) { block = 1195; continue; }
              r9 = r1[9];
              r8 = r9.p;
              r5 = r8[1];
              if (r5) { block = 215; continue; }
              r5 = globalThis;
              r11 = H.globalValue("Error");
              r12 = r8[3];
              r10 = "chat.screen.sessionNotReady";
              r5 = void 0;
              r25 = Reflect.apply(r12, r5, [r10]);
              r10 = void 0;
              r26 = r10;
              r5 = Reflect.construct(r11, [r25]);
              r5 = H.isObject(r5) ? r5 : r10;
              throw r5;
            case 215:
              handler = 1396;
              r5 = r1[8];
              r10 = {presentation: null, path: null, name: null, kind: null};
              r11 = r5[2];
              r10.presentation = r11;
              r11 = r5[0];
              r11 = r11.path;
              r10.path = r11;
              r11 = r5[0];
              r11 = r11.name;
              r10.name = r11;
              r11 = r5[0];
              r11 = r11.kind;
              r10.kind = r11;
              r5[7] = r10;
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r14 = r9.deliverableTooLargeError;
              r9 = r5[0];
              r12 = r9.kind;
              r9 = r5[0];
              r11 = r9.size;
              r9 = r8[3];
              r5 = r5[4];
              r10 = "open";
              r8 = r10;
              if (r5 === r8) { block = 372; continue; }
              r5 = r1[8];
              r15 = r5[4];
              r1[7] = r15;
              r5 = null;
              if (!(r15 == r5)) { block = 368; continue; }
              r1[7] = r10;
            case 368:
              handler = 1396;
              r8 = r1[7];
            case 372:
              handler = 1396;
              r5 = r1[8];
              r26 = void 0;
              r25 = r12;
              r24 = r11;
              r23 = r9;
              r22 = r8;
              r8 = Reflect.apply(r14, r26, [r25, r24, r23, r22]);
              r5[8] = r8;
              r8 = r5[8];
              r5 = r1[8];
              if (r8) { block = 1189; continue; }
              r8 = r1[9];
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r13, [r8]);
              r11 = r8.deliverableOpenPlanOf;
              r8 = r5[0];
              r9 = r8.kind;
              r8 = r5[0];
              r8 = r8.size;
              r8 = Reflect.apply(r11, r13, [r9, r8]);
              r5[9] = r8;
              r8 = r5[6];
              if (r8) { block = 722; continue; }
              r8 = r1[8];
              r9 = r8[4];
              if (!(r9 === r10)) { block = 722; continue; }
              r8 = r8[9];
              r9 = r8.mode;
              r8 = "stream";
              if (!(r9 === r8)) { block = 722; continue; }
              r8 = r1[8];
              r9 = r1[9];
              r9 = r9.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r11, r13, [r9]);
              r9 = r9.isStreamableKind;
              r8 = r8[0];
              r8 = r8.kind;
              r8 = Reflect.apply(r9, r13, [r8]);
              if (!r8) { block = 722; continue; }
              r8 = r1[9];
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r13, [r8]);
              r8 = r8.canStreamMedia;
              r8 = Reflect.apply(r8, r13, []);
              if (!r8) { block = 722; continue; }
              r15 = r1[8];
              r8 = r1[9];
              r9 = r8.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r11, r13, [r9]);
              r14 = r9.openStreamedMedia;
              r16 = r8.p;
              r25 = r16[0];
              r24 = r16[1];
              r23 = r15[7];
              r8 = {text: null, onProgress: null, signal: null};
              r16 = r16[3];
              r8.text = r16;
              r16 = r15[1];
              r8.onProgress = r16;
              r15 = r15[3];
              r8.signal = r15;
              r26 = void 0;
              r22 = r8;
              r9 = Reflect.apply(r14, r26, [r25, r24, r23, r22]);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 722:
              handler = 1396;
              r8 = r1[8];
              r9 = r8[6];
              if (r9) { block = 890; continue; }
              r9 = r8[4];
              if (!(r9 === r10)) { block = 890; continue; }
              r8 = r8[9];
              r9 = r8.mode;
              r8 = "pdf-range";
              if (!(r9 === r8)) { block = 890; continue; }
              r14 = r1[8];
              r8 = r1[9];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r9.openPdfRangePreview;
              r15 = r8.p;
              r25 = r15[0];
              r24 = r15[1];
              r23 = r14[7];
              r8 = {text: null, onProgress: null, signal: null};
              r15 = r15[3];
              r8.text = r15;
              r15 = r14[1];
              r8.onProgress = r15;
              r14 = r14[3];
              r8.signal = r14;
              r26 = void 0;
              r22 = r8;
              r8 = Reflect.apply(r12, r26, [r25, r24, r23, r22]);
              r1[10] = r4;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 890:
              handler = 1396;
              r7 = r1[8];
              r8 = r7[6];
              if (r8) { block = 1026; continue; }
              r9 = r7[4];
              r8 = "open";
              if (!(r9 === r8)) { block = 1026; continue; }
              r7 = r7[9];
              r7 = r7.rangeBytes;
              r15 = void 0;
              if (r7 === r15) { block = 1026; continue; }
              r7 = r1[8];
              r8 = r1[9];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r15, [r9]);
              r14 = r9.fetchDeliverablePreview;
              r8 = r8.p;
              r25 = r8[0];
              r24 = r8[1];
              r23 = r7[7];
              r22 = r7[1];
              r21 = r8[3];
              r20 = r7[5];
              r18 = r7[3];
              r26 = void 0;
              r19 = void 0;
              r8 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21, r20, r19, r18]);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 1026:
              handler = 1396;
              r8 = r1[8];
              r9 = r8[6];
              if (r9) { block = 1085; continue; }
              r10 = r8[4];
              r7 = void 0;
              r7 = r10 === r7;
              if (r7) { block = 1062; continue; }
              r11 = r8[4];
              r10 = "open";
              r7 = r11 === r10;
            case 1062:
              handler = 1396;
              if (!r7) { block = 1082; continue; }
              r8 = r8[0];
              r10 = r8.kind;
              r8 = "image";
              r7 = r10 === r8;
            case 1082:
              handler = 1396;
              r9 = r7;
            case 1085:
              handler = 1396;
              r7 = r1[8];
              r8 = r1[9];
              r7[11] = r9;
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r16 = void 0;
              r9 = Reflect.apply(r10, r16, [r9]);
              r15 = r9.fetchDeliverableFile;
              r8 = r8.p;
              r25 = r8[0];
              r24 = r8[1];
              r23 = r7[7];
              r22 = r7[1];
              r21 = r8[3];
              r20 = r7[5];
              r18 = r7[3];
              r17 = r7[11];
              r26 = void 0;
              r19 = void 0;
              r8 = Reflect.apply(r15, r26, [r25, r24, r23, r22, r21, r20, r19, r18, r17]);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 1189:
              handler = 1396;
              r5 = r5[8];
              throw r5;
            case 1195:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1214:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 1223:
              handler = 1396;
              r5 = 1;
              if (r3 === r5) { block = 1387; continue; }
              if (r3 === r4) { block = 1368; continue; }
              r7 = env.p;
              r1[9] = r7;
              r8 = H.scope(null);
              r1[8] = r8;
              r7 = void 0;
              r8[6] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              r8[4] = r9;
              r9 = r1[5];
              r8[5] = r9;
              r9 = r1[6];
              if (!(r9 === r7)) { block = 1321; continue; }
              r9 = false;
            case 1321:
              handler = 1396;
              r8[6] = r9;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1368:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1387:
              handler = 1396;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 1396:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 1407:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1442; continue; }
              if (r3 === r4) { block = 1430; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1430:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1442:
              handler = -1;
              throw r0;
            case 1444:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37941 · ?anon_0_
  function make37941(env) {
    return H.capture(function fn37941(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 387; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 350; continue; }
              handler = 339;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[3];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.bytes;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 339;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 339;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 131:
              handler = 339;
              r5 = 1;
              if (r3 === r5) { block = 330; continue; }
              if (r3 === r4) { block = 311; continue; }
              r8 = env.p;
              r7 = H.scope(null);
              r1[3] = r7;
              r14 = r1[0];
              r13 = r1[1];
              r12 = r1[2];
              r11 = void 0;
              r7[0] = r11;
              r7 = r8.p;
              r10 = r7[1];
              if (r10) { block = 228; continue; }
              r9 = globalThis;
              r16 = H.globalValue("Error");
              r15 = r7[3];
              r9 = "chat.screen.sessionNotReady";
              r23 = Reflect.apply(r15, r11, [r9]);
              r15 = void 0;
              r24 = r15;
              r9 = Reflect.construct(r16, [r23]);
              r9 = H.isObject(r9) ? r9 : r15;
              throw r9;
            case 228:
              handler = 339;
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.downloadDeliverableFile;
              r23 = r7[0];
              r20 = make38774(r11);
              r24 = void 0;
              r22 = r10;
              r21 = r14;
              r19 = r13;
              r18 = void 0;
              r17 = r12;
              r7 = Reflect.apply(r9, r24, [r23, r22, r21, r20, r19, r18, r17]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 311:
              handler = 339;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 330:
              handler = 339;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 339:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 350:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 373; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 373:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 385:
              handler = -1;
              throw r0;
            case 387:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37942 · ?anon_0_
  function make37942(env) {
    return H.capture(function fn37942(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1476; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = globalThis;
              r17 = void 0;
              r16 = 4;
              r15 = "chat.screen.fileLinkFailed";
              r14 = "chat.screen.sessionNotReady";
              r13 = env.p;
              r12 = r13.p.p;
              r11 = null;
              r10 = 5;
              r9 = "chat.screen.retryLater";
              r8 = "image";
              if (r20 === r7) { block = 1442; continue; }
            case 79:
              handler = 1394;
              r2 = r4;
              r1[8] = r4;
              r20 = r1[7];
              if (r19 === r20) { block = 982; continue; }
              if (r5 === r20) { block = 931; continue; }
              if (r4 === r20) { block = 882; continue; }
              if (r7 === r20) { block = 600; continue; }
              if (r16 === r20) { block = 256; continue; }
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 188; continue; }
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 188:
              handler = 1394;
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 247:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 256:
              handler = 1394;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 532; continue; }
              r20 = r1[3];
              r21 = r1[4];
              r20[3] = r0;
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.endFileOpen;
              r21 = Reflect.apply(r21, r17, []);
              r20 = r20[3];
              r20 = r20.type;
              if (!(r20 === r8)) { block = 477; continue; }
              r22 = r1[3];
              r23 = r1[4];
              r21 = {image: null};
              r20 = {uri: null, label: null, source: null};
              r24 = r22[3];
              r24 = r24.uri;
              r20.uri = r24;
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r17, [r23]);
              r24 = r23.fileNameOfPath;
              r23 = r22[0];
              r23 = Reflect.apply(r24, r17, [r23]);
              r20.label = r23;
              r22 = r22[1];
              r20.source = r22;
              r21.image = r20;
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 477:
              handler = 1394;
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 532:
              handler = 1394;
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 591:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 600:
              handler = 1394;
              r21 = r1[3];
              r20 = r1[4];
              r22 = r1[5];
              r6 = r22;
              r1[6] = r5;
              r21[4] = r22;
              r20 = r20.p.p;
              r23 = r20[0];
              r22 = r20[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.endFileOpen;
              r22 = Reflect.apply(r22, r17, []);
              r21 = r21[4];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[8];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.DeliverableCancelledError;
              r20 = r21 instanceof r20;
              if (r20) { block = 827; continue; }
              r22 = r1[3];
              r20 = r1[4];
              r23 = r20.p;
              r21 = r23[4];
              r20 = {title: null, message: null};
              r23 = r23[3];
              r23 = Reflect.apply(r23, r17, [r15]);
              r20.title = r23;
              r23 = r22[4];
              r22 = H.globalValue("Error");
              r22 = r23 instanceof r22;
              if (!r22) { block = 759; continue; }
              r22 = r1[3];
              r22 = r22[4];
              r22 = r22.message;
              if (r22) { block = 778; continue; }
            case 759:
              handler = 1394;
              r22 = r1[4];
              r22 = r22.p;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r17, [r9]);
              block = 791; continue;
            case 778:
              handler = 1394;
              r23 = r1[3];
              r23 = r23[4];
              r22 = r23.message;
            case 791:
              handler = 1394;
              r20.message = r22;
              r21 = Reflect.apply(r21, r17, [r20]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 827:
              handler = 1394;
              r1[6] = r19;
              r20 = r1[4];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.setFileOpenCancelHandler;
              r20 = Reflect.apply(r20, r17, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 882:
              handler = 1394;
              r21 = r1[4];
              r20 = r1[5];
              r6 = r20;
              r1[6] = r19;
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.setFileOpenCancelHandler;
              r21 = Reflect.apply(r21, r17, [r11]);
              throw r20;
            case 931:
              handler = 1394;
              if (r3 === r5) { block = 973; continue; }
              if (r3 === r4) { block = 954; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 954:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 973:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 982:
              handler = 1394;
              if (r3 === r5) { block = 1385; continue; }
              if (r3 === r4) { block = 1366; continue; }
              r1[4] = r13;
              r28 = H.scope(r12);
              r1[3] = r28;
              r25 = r1[0];
              r28[0] = r25;
              r20 = r1[1];
              r28[1] = r17;
              r28[2] = r17;
              r28[3] = r17;
              r1[2] = r20;
              if (!(r20 == r11)) { block = 1055; continue; }
              r20 = r13.p;
              r20 = r20[7];
              r1[2] = r20;
            case 1055:
              handler = 1394;
              r26 = r1[2];
              r28[1] = r26;
              r20 = r13.p;
              r24 = r20[1];
              if (r24) { block = 1142; continue; }
              r22 = r20[4];
              r21 = {title: null, message: null};
              r23 = r20[3];
              r23 = Reflect.apply(r23, r17, [r15]);
              r21.title = r23;
              r23 = r20[3];
              r23 = Reflect.apply(r23, r17, [r14]);
              r21.message = r23;
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1142:
              handler = 1394;
              r21 = H.globalValue("AbortController");
              r22 = void 0;
              r35 = r22;
              r21 = Reflect.construct(r21, []);
              r27 = H.isObject(r21) ? r21 : r22;
              r28[2] = r27;
              r22 = r12[0];
              r21 = r12[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.setFileOpenCancelHandler;
              r21 = make38775(r28);
              r21 = Reflect.apply(r22, r17, [r21]);
              r1[6] = r4;
              r22 = r12[0];
              r21 = r12[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r17, [r21]);
              r23 = r21.openLinkedFile;
              r22 = r20[0];
              r31 = r20[3];
              r20 = {onStart: null, onProgress: null, onFetched: null, signal: null, bookmarkSource: null};
              r28 = make38776(r28);
              r20.onStart = r28;
              r29 = r12[0];
              r28 = r12[1];
              r28 = r28[7];
              r28 = Reflect.apply(r29, r17, [r28]);
              r28 = r28.reportFileOpenProgress;
              r20.onProgress = r28;
              r29 = r12[0];
              r28 = r12[1];
              r28 = r28[7];
              r28 = Reflect.apply(r29, r17, [r28]);
              r28 = r28.endFileOpen;
              r20.onFetched = r28;
              r27 = r27.signal;
              r20.signal = r27;
              r20.bookmarkSource = r26;
              r35 = void 0;
              r34 = r22;
              r33 = r24;
              r32 = r25;
              r30 = r20;
              r21 = Reflect.apply(r23, r35, [r34, r33, r32, r31, r30]);
              r1[7] = r16;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1366:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1385:
              handler = 1394;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1394:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[5] = r20;
              r20 = r1[6];
              if (r19 === r20) { block = 1433; continue; }
              if (r5 === r20) { block = 1424; continue; }
              r1[7] = r7;
              block = 79; continue;
            case 1424:
              handler = -1;
              r1[7] = r4;
              block = 79; continue;
            case 1433:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1442:
              handler = -1;
              if (r3 === r5) { block = 1474; continue; }
              if (r3 === r4) { block = 1462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1474:
              handler = -1;
              throw r0;
            case 1476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F37943 · ?anon_0_
  function make37943(env) {
    return H.capture(function fn37943() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 604; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 567; continue; }
              handler = 556;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 425; continue; }
              r5 = 1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.kind;
              r5 = "ready";
              if (!(r7 === r5)) { block = 341; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r5 = r9.p.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[10];
              r8 = void 0;
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.openExtensionPage;
              r5 = {slug: null, versionName: null, title: null};
              r11 = r9[0];
              r11 = r11.extension;
              r5.slug = r11;
              r10 = r10[0];
              r10 = r10.record;
              r10 = r10.versionName;
              r5.versionName = r10;
              r10 = r9[0];
              r10 = r10.title;
              r5.title = r10;
              r9 = r9[0];
              r9 = r9.detail;
              if (r9 === r8) { block = 236; continue; }
              r9 = r1[1];
              r10 = {detail: null};
              r9 = r9[0];
              r9 = r9.detail;
              r10.detail = r9;
              block = 238; continue;
            case 236:
              handler = 556;
              r10 = {};
            case 238:
              handler = 556;
              r9 = r1[1];
              r13 = r5;
              r12 = r10;
              r10 = H.spread(r13, r12);
              r10 = r9[0];
              r10 = r10.id;
              H.own(r5, "cardId", r10);
              r9 = r9.p;
              r9 = r9[1];
              if (r9) { block = 282; continue; }
              r9 = {};
              block = 307; continue;
            case 282:
              handler = 556;
              r11 = r1[1];
              r10 = {sessionId: null};
              r11 = r11.p;
              r11 = r11[1];
              r10.sessionId = r11;
              r9 = r10;
            case 307:
              handler = 556;
              r13 = r5;
              r12 = r9;
              r9 = H.spread(r13, r12);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 341:
              handler = 556;
              r5 = r1[1];
              r5 = r5.p.p;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r5[10];
              r7 = void 0;
              r5 = Reflect.apply(r8, r7, [r5]);
              r5 = r5.openSettingsExtensions;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 397:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 416:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 425:
              handler = 556;
              r5 = 1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 528; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8 = r7.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.resolveInstalled;
              r7 = r7[0];
              r7 = r7.extension;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 528:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 547:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 556:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 567:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 590; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 590:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 602:
              handler = -1;
              throw r0;
            case 604:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38774
  function make38774(env) {
    return H.capture(function fn38774() {
      return void 0;
    }, env);
  }

  // F38775
  function make38775(env) {
    return H.capture(function fn38775() {
      const value = env[2];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F38776 · onStart
  function make38776(env) {
    return H.capture(function onStart() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_beginFileOpen = value4.beginFileOpen;
      const value5 = value2[5];
      const value6 = value(value5);
      const get_fileNameOfPath = value6.fileNameOfPath;
      const value7 = env[0];
      const value8 = get_fileNameOfPath(value7);
      return get_beginFileOpen(value8);
    }, env);
  }

  return make2927(void 0);
};
