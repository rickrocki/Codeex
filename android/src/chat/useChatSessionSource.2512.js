// Metro 2512 · useChatSessionSource
module.exports = function(H) {
  // F2513
  function make2513(env) {
    return H.capture(function module2512(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17194(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatSessionProvider = make17195(scope);
      exports.useChatSessionSource = make17193(scope);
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
      const get_createContext = value4.createContext;
      const value6 = get_createContext(null);
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F17193 · useChatSessionSource
  function make17193(env) {
    return H.capture(function useChatSessionSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[2];
      r2 = r2.useContext;
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(r1)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r5 = "Missing chat session provider";
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F17194 · ChatSessionRuntime
  function make17194(env) {
    return H.capture(function ChatSessionRuntime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      r5 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r8 = r6.source;
      r4[0] = r8;
      r13 = r6.params;
      r1 = void 0;
      r4[1] = r1;
      r4[2] = r1;
      r4[3] = r1;
      r4[4] = r1;
      r12 = r5[0];
      r11 = r5[1];
      r6 = r11[3];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.useChatStream;
      r10 = Reflect.apply(r6, r1, [r13]);
      r4[1] = r10;
      r6 = r11[4];
      r6 = Reflect.apply(r12, r1, [r6]);
      r7 = r6.useChatMux;
      r6 = r13.api;
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r11[5];
      r6 = Reflect.apply(r12, r1, [r6]);
      r7 = r6.useChatQueue;
      r6 = {api: null, sessionId: null, hostQueue: null};
      r9 = r13.api;
      r6.api = r9;
      r9 = r13.sessionId;
      r6.sessionId = r9;
      r9 = r10.queue;
      r6.hostQueue = r9;
      r15 = Reflect.apply(r7, r1, [r6]);
      r4[2] = r15;
      r30 = r10.answerApproval;
      r29 = r10.answerQuestion;
      r28 = r10.retry;
      r27 = r10.retrySend;
      r26 = r10.setInput;
      r25 = r10.getAttachments;
      r24 = r10.setAttachments;
      r23 = r10.send;
      r22 = r10.showPendingRow;
      r21 = r10.dropPendingRow;
      r20 = r10.pickImage;
      r19 = r10.captureImage;
      r18 = r10.removeAttachment;
      r17 = r10.retryAttachment;
      r16 = r10.stop;
      r14 = r10.continueFailed;
      r6 = r10.loadOlder;
      r7 = r11[6];
      r7 = Reflect.apply(r12, r1, [r7]);
      r9 = r7.useStableHandlers;
      r7 = {answerApproval: null, answerQuestion: null, retry: null, retrySend: null, setInput: null, getAttachments: null, setAttachments: null, send: null, showPendingRow: null, dropPendingRow: null, pickImage: null, captureImage: null, removeAttachment: null, retryAttachment: null, stop: null, continueFailed: null, loadOlder: null, handleQueueAction: null, handleQueueError: null, clearQueueError: null};
      r7.answerApproval = r30;
      r7.answerQuestion = r29;
      r7.retry = r28;
      r7.retrySend = r27;
      r7.setInput = r26;
      r7.getAttachments = r25;
      r7.setAttachments = r24;
      r7.send = r23;
      r7.showPendingRow = r22;
      r7.dropPendingRow = r21;
      r7.pickImage = r20;
      r7.captureImage = r19;
      r7.removeAttachment = r18;
      r7.retryAttachment = r17;
      r7.stop = r16;
      r7.continueFailed = r14;
      r7.loadOlder = r6;
      r6 = r15.handleQueueAction;
      r7.handleQueueAction = r6;
      r6 = r15.handleQueueError;
      r7.handleQueueError = r6;
      r6 = r15.clearQueueError;
      r7.clearQueueError = r6;
      r6 = r13.draftSessionId;
      if (!(r6)) {
        r6 = r13.sessionId;
      }
      r14 = Reflect.apply(r9, r1, [r7, r6]);
      r5 = r5[2];
      r7 = r5.useRef;
      r6 = [];
      r6 = Reflect.apply(r7, r1, [r6]);
      r4[3] = r6;
      r9 = r5.useMemo;
      r6 = r15.queue;
      r7 = [];
      r7[0] = r6;
      r6 = r10.messages;
      r7[1] = r6;
      r6 = make27621(r4);
      r13 = Reflect.apply(r9, r1, [r6, r7]);
      r6 = r11[7];
      r6 = Reflect.apply(r12, r1, [r6]);
      r7 = r6.localQueuedRows;
      r6 = r10.messages;
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.length;
      r0 = 0;
      r3 = r6 > r0;
      r7 = r5.useRef;
      r6 = [];
      r6 = Reflect.apply(r7, r1, [r6]);
      r4[4] = r6;
      r9 = r5.useMemo;
      r6 = r10.messages;
      r7 = [];
      r7[0] = r6;
      r6 = make27622(r4);
      r9 = Reflect.apply(r9, r1, [r6, r7]);
      r7 = r8.stage;
      r6 = {};
      r32 = r6;
      r31 = r10;
      r16 = H.spread(r32, r31);
      r32 = r6;
      r31 = r15;
      r15 = H.spread(r32, r31);
      r32 = r6;
      r31 = r14;
      r14 = H.spread(r32, r31);
      r14 = r10.messages;
      r14 = r14.length;
      r2 = r14 > r0;
      H.own(r6, "hasMessages", r2);
      H.own(r6, "dockQueue", r13);
      H.own(r6, "queuedImmediate", r3);
      r11 = r11[7];
      r11 = Reflect.apply(r12, r1, [r11]);
      r12 = r11.queueDisplayActive;
      r11 = r10.messages;
      r10 = r10.running;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      H.own(r6, "queueActive", r10);
      H.own(r6, "historyWorkflowRuns", r9);
      r6 = Reflect.apply(r7, r8, [r6]);
      // Flush a new local echo with the composer clear. Keep history and
      // streaming updates in the normal passive publish.
      const messages = r4[1].messages;
      const last = messages[messages.length - 1];
      const echo = last && last.role === "user" && (last.pending || last.pendingState) ? last.id : null;
      const publish = make27623(r4);
      r5.useLayoutEffect(() => {
        if (echo) publish();
      }, [r8, echo]);
      r5.useEffect(publish);
      r1 = null;
      return r1;
    }, env);
  }

  // F17195 · ChatSessionProvider
  function make17195(env) {
    return H.capture(function ChatSessionProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = arg1;
            r10 = r6[0];
            r5 = r6[1];
            r7 = r5[8];
            r2 = void 0;
            r7 = Reflect.apply(r10, r2, [r7]);
            r7 = r7.c;
            r0 = 9;
            r7 = Reflect.apply(r7, r2, [r0]);
            r12 = r8.params;
            r11 = r8.source;
            r9 = r8.children;
            r8 = r6[2];
            r14 = r8.default;
            r13 = r14.useState;
            r8 = r5[9];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.createChatSessionSource;
            r14 = Reflect.apply(r13, r14, [r8]);
            r8 = r14;
            r13 = H.begin(r8);
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r8 = r13;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 113; continue; }
            r8 = r14;
          case 113:
            if (r1) { block = 119; continue; }
            H.close(r13, false);
          case 119:
            r5 = r5[10];
            r5 = Reflect.apply(r10, r2, [r5]);
            r13 = r5.usePromoChatSource;
            r3 = null;
            r1 = r12 == r3;
            r10 = void 0;
            if (r1) { block = 150; continue; }
            r10 = r12.sessionId;
          case 150:
            if (!(r10 == r3)) { block = 158; continue; }
            r10 = "";
          case 158:
            r1 = r12 == r3;
            r5 = void 0;
            if (r1) { block = 173; continue; }
            r5 = r12.initialTitle;
          case 173:
            if (!(r5 == r3)) { block = 181; continue; }
            r5 = "";
          case 181:
            r5 = Reflect.apply(r13, r2, [r10, r5]);
            r10 = r11;
            if (!(r10 == r3)) { block = 197; continue; }
            r10 = r5;
          case 197:
            if (!(r10 == r3)) { block = 204; continue; }
            r10 = r8;
          case 204:
            r1 = !r11;
            if (r11) { block = 216; continue; }
            r4 = !r5;
            r1 = !r4;
          case 216:
            r5 = r7[0];
            if (!(r5 === r10)) { block = 254; continue; }
            r5 = r7[1];
            if (!(r5 === r1)) { block = 254; continue; }
            r5 = r7[2];
            if (!(r5 === r12)) { block = 254; continue; }
            r5 = r7[3];
            if (!(r5 === r11)) { block = 254; continue; }
            r8 = r7[4];
            block = 339; continue;
          case 254:
            r5 = null;
            if (r11) { block = 302; continue; }
            r5 = null;
            if (r1) { block = 302; continue; }
            r5 = null;
            if (!r12) { block = 302; continue; }
            r13 = r6[3];
            r15 = r13.jsx;
            r14 = r6[5];
            r13 = {source: null, params: null};
            r13.source = r10;
            r13.params = r12;
            r5 = Reflect.apply(r15, r2, [r14, r13]);
          case 302:
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r1;
            r0 = 2;
            r7[r0] = r12;
            r0 = 3;
            r7[r0] = r11;
            r0 = 4;
            r7[r0] = r5;
            r8 = r5;
          case 339:
            r5 = r7[5];
            if (!(r5 === r10)) { block = 369; continue; }
            r5 = r7[6];
            if (!(r5 === r9)) { block = 369; continue; }
            r5 = r7[7];
            if (!(r5 === r8)) { block = 369; continue; }
            r5 = r7[8];
            block = 451; continue;
          case 369:
            r11 = r6[3];
            r12 = r11.jsxs;
            r6 = r6[4];
            r11 = r6.Provider;
            r6 = {value: null, children: null};
            r6.value = r10;
            r13 = [];
            r13[0] = r8;
            r13[1] = r9;
            r6.children = r13;
            r6 = Reflect.apply(r12, r2, [r11, r6]);
            r0 = 5;
            r7[r0] = r10;
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r8;
            r0 = 8;
            r7[r0] = r6;
            r5 = r6;
          case 451:
            return r5;
        }
      }
    }, env);
  }

  // F27621
  function make27621(env) {
    return H.capture(function fn27621() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[7];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r6 = r2.withLocalQueuedItems;
      r2 = r3[7];
      r2 = Reflect.apply(r4, r0, [r2]);
      r8 = r2.queueForDock;
      r2 = r1[2];
      r7 = r2.queue;
      r2 = r1[1];
      r5 = r2.messages;
      r5 = Reflect.apply(r8, r0, [r7, r5]);
      r2 = r2.messages;
      r2 = Reflect.apply(r6, r0, [r5, r2]);
      r3 = r3[7];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.sameQueueFrames;
      r1 = r1[3];
      r3 = r1.current;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(r3)) {
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F27622
  function make27622(env) {
    return H.capture(function fn27622() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = r3[1];
            r4 = r1.messages;
            r2 = r4.flatMap;
            r0 = void 0;
            r1 = make34377(r0);
            r2 = Reflect.apply(r2, r4, [r1]);
            r5 = r2.length;
            r1 = r3[4];
            r4 = r1.current;
            r4 = r4.length;
            if (!(r5 === r4)) { block = 71; continue; }
            r4 = r2.some;
            r3 = make34378(r3);
            r3 = Reflect.apply(r4, r2, [r3]);
            if (!r3) { block = 77; continue; }
          case 71:
            r1.current = r2;
          case 77:
            r1 = r1.current;
            return r1;
        }
      }
    }, env);
  }

  // F27623
  function make27623(env) {
    return H.capture(function fn27623() {
      const value = env[0];
      const get_publish = value.publish;
      Reflect.apply(get_publish, value, []);
      return void 0;
    }, env);
  }

  // F34377
  function make34377(env) {
    return H.capture(function fn34377(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.kind;
            r0 = "workflow";
            if (!(r2 === r0)) { block = 25; continue; }
            r0 = r1.workflow;
            if (r0) { block = 31; continue; }
          case 25:
            r0 = [];
            block = 48; continue;
          case 31:
            r2 = r1.workflow;
            r1 = [];
            r1[0] = r2;
            r0 = r1;
          case 48:
            return r0;
        }
      }
    }, env);
  }

  // F34378
  function make34378(env) {
    return H.capture(function fn34378(arg1, arg2) {
      const value = env[4];
      const get_current = value.current;
      const value2 = get_current[arg2];
      return arg1 !== value2;
    }, env);
  }

  return make2513(void 0);
};
