// Metro 2585 · usePromoChatSource
module.exports = function(H) {
  // F2586
  function make2586(env) {
    return H.capture(function module2585(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePromoChatSource = make17538(scope);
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
      scope[4] = make17539(void 0);
      const scope2 = H.scope(env);
      scope2[0] = void 0;
      const get_default2 = value4.default;
      const value6 = make27932(void 0);
      const value7 = get_default2(value6);
      scope2[0] = value7;
      scope[5] = make27933(scope2);
      return void 0;
    }, env);
  }

  // F17538 · usePromoChatSource
  function make17538(env) {
    return H.capture(function usePromoChatSource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r5 = H.scope(env);
      r9 = arg1;
      r5[0] = r9;
      r8 = arg2;
      r5[1] = r8;
      r6 = r2[3];
      r11 = r6.useSyncExternalStore;
      r7 = r2[0];
      r3 = r2[1];
      r2 = r3[3];
      r0 = void 0;
      r2 = Reflect.apply(r7, r0, [r2]);
      r10 = r2.subscribePromoScene;
      r2 = r3[3];
      r2 = Reflect.apply(r7, r0, [r2]);
      r4 = r2.readPromoScene;
      r2 = r3[3];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.readPromoScene;
      r10 = Reflect.apply(r11, r0, [r10, r4, r2]);
      r2 = null;
      r1 = r10 == r2;
      r4 = void 0;
      if (!(r1)) {
        r10 = r10.chats;
        r1 = r10 == r2;
        r4 = void 0;
        if (!(r1)) {
          r4 = r10[r9];
        }
      }
      if (!(!(r4 == r2))) {
        r4 = null;
      }
      r5[2] = r4;
      r10 = r6.useMemo;
      r3 = r3[4];
      r3 = Reflect.apply(r7, r0, [r3]);
      r7 = r3.createChatSessionSource;
      r3 = [];
      r3 = Reflect.apply(r10, r0, [r7, r3]);
      r5[3] = r3;
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r4;
      r6[1] = r9;
      r6[2] = r8;
      r6[3] = r3;
      r5 = make27931(r5);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r2 = null;
      if (r4) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17539 · noop
  function make17539(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F27928
  function make27928(env) {
    return H.capture(function fn27928(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.turnLifecycle;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.state;
      }
      r1 = "running";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F27929
  function make27929(env) {
    return H.capture(function fn27929(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.turnLifecycle;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.state;
      }
      r1 = "running";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F27930 · getAttachments
  function make27930(env) {
    return H.capture(function getAttachments() {
      return [];
    }, env);
  }

  // F27931
  function make27931(env) {
    return H.capture(function fn27931() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = env;
      r5 = r4[2];
      if (!(r5)) {
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[5];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.resetLiveSteps;
        r6 = r4[0];
        r6 = Reflect.apply(r7, r1, [r6]);
        return r1;
      }
      r8 = r5.liveSteps;
      r2 = null;
      if (!(!(r8 == r2))) {
        r8 = [];
      }
      r7 = r8.map;
      r1 = void 0;
      r6 = make34552(r1);
      r9 = Reflect.apply(r7, r8, [r6]);
      r12 = env.p;
      r7 = r12[0];
      r6 = r12[1];
      r6 = r6[5];
      r6 = Reflect.apply(r7, r1, [r6]);
      r8 = r6.applyLiveSteps;
      r7 = r4[0];
      r6 = r5.liveTurn;
      if (!(!(r6 == r2))) {
        r6 = null;
      }
      r16 = true;
      r19 = void 0;
      r18 = r7;
      r17 = r9;
      r15 = r6;
      r6 = Reflect.apply(r8, r19, [r18, r17, r16, r15]);
      r6 = r4[3];
      r7 = r6.stage;
      r11 = r4[1];
      r8 = r5.messages;
      r9 = r8.some;
      r5 = make27928(r1);
      r10 = Reflect.apply(r9, r8, [r5]);
      r9 = r8.find;
      r5 = make27929(r1);
      r5 = Reflect.apply(r9, r8, [r5]);
      r3 = r5 == r2;
      r9 = void 0;
      if (!(r3)) {
        r5 = r5.turnLifecycle;
        r3 = r5 == r2;
        r9 = void 0;
        if (!(r3)) {
          r9 = r5.turn;
        }
      }
      if (!(!(r9 == r2))) {
        r9 = null;
      }
      r5 = {title: null, messages: null, presentedByTurn: null, turnFactsByTurn: null, running: null, runningTurn: null, completedTurn: null, interrupted: false, stopAck: "idle", queue: null, queueError: "", jobs: null, pendingQuestion: null, pendingApproval: null, loading: false, historySettled: true, contentSettled: true, historyBehind: false, error: "", hasMore: false, loadingOlder: false, streamState: "connected", input: "", getAttachments: null, setAttachments: null, send: null, showPendingRow: null, dropPendingRow: null, pickImage: null, captureImage: null, attachRecentPhoto: null, removeAttachment: null, retryAttachment: null, stop: null, continueFailed: null, retry: null, retrySend: null, loadOlder: null, answerApproval: null, answerQuestion: null, setInput: null, handleQueueAction: null, handleQueueError: null, clearQueueError: null, hasMessages: null, dockQueue: null, queueActive: false, queuedImmediate: false, historyWorkflowRuns: null};
      r5.title = r11;
      r5.messages = r8;
      r11 = globalThis;
      r13 = H.globalValue("Map");
      r14 = void 0;
      r19 = r14;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r14;
      r5.presentedByTurn = r13;
      r11 = H.globalValue("Map");
      r13 = void 0;
      r19 = r13;
      r11 = Reflect.construct(r11, []);
      r11 = H.isObject(r11) ? r11 : r13;
      r5.turnFactsByTurn = r11;
      r5.running = r10;
      r5.runningTurn = r9;
      r9 = null;
      if (!(r10)) {
        r10 = r8.at;
        r0 = -1;
        r11 = Reflect.apply(r10, r8, [r0]);
        r3 = r11 == r2;
        r10 = void 0;
        if (!(r3)) {
          r10 = r11.turn;
        }
        if (!(!(r10 == r2))) {
          r10 = null;
        }
        r9 = r10;
      }
      r5.completedTurn = r9;
      r9 = [];
      r5.queue = r9;
      r9 = [];
      r5.jobs = r9;
      r9 = make27930(r1);
      r5.getAttachments = r9;
      r9 = r12[4];
      r5.setAttachments = r9;
      r10 = r12[5];
      r5.send = r10;
      r5.showPendingRow = r9;
      r5.dropPendingRow = r9;
      r5.pickImage = r10;
      r5.captureImage = r10;
      r11 = H.scope(null);
      r12 = r12[2];
      r13 = r12.default;
      r12 = make34550(r1);
      r12 = Reflect.apply(r13, r1, [r12]);
      r11[0] = r12;
      r11 = make34551(r11);
      r5.attachRecentPhoto = r11;
      r5.removeAttachment = r9;
      r5.retryAttachment = r9;
      r5.stop = r10;
      r5.continueFailed = r10;
      r5.retry = r10;
      r5.retrySend = r10;
      r5.loadOlder = r10;
      r5.answerApproval = r10;
      r5.answerQuestion = r10;
      r5.setInput = r9;
      r5.handleQueueAction = r10;
      r5.handleQueueError = r9;
      r5.clearQueueError = r9;
      r8 = r8.length;
      r0 = 0;
      r1 = r8 > r0;
      r5.hasMessages = r1;
      r8 = [];
      r5.dockQueue = r8;
      r8 = [];
      r5.historyWorkflowRuns = r8;
      r5 = Reflect.apply(r7, r6, [r5]);
      r5 = r6.publish;
      r5 = Reflect.apply(r5, r6, []);
      r4 = make34553(r4);
      return r4;
    }, env);
  }

  // F27932
  function make27932(env) {
    return H.capture(function fn27932() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34554(scope));
    }, env);
  }

  // F27933 · noopAsync
  function make27933(env) {
    return H.capture(function noopAsync() {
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

  // F34550
  function make34550(env) {
    return H.capture(function fn34550() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37668(scope));
    }, env);
  }

  // F34551 · attachRecentPhoto
  function make34551(env) {
    return H.capture(function attachRecentPhoto() {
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

  // F34552
  function make34552(env) {
    return H.capture(function fn34552(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = {key: null, step: null};
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "promo-";
      r1 = arg2;
      r1 = Reflect.apply(r3, r2, [r1]);
      r0.key = r1;
      r1 = arg1;
      r0.step = r1;
      return r0;
    }, env);
  }

  // F34553
  function make34553(env) {
    return H.capture(function fn34553() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_resetLiveSteps = value4.resetLiveSteps;
      const value5 = env[0];
      get_resetLiveSteps(value5);
      return void 0;
    }, env);
  }

  // F34554 · ?anon_0_
  function make34554(env) {
    return H.capture(function fn34554() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37668 · ?anon_0_
  function make37668(env) {
    return H.capture(function fn37668() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2586(void 0);
};
