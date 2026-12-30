// Metro 2584 · sameSessionFields
module.exports = function(H) {
  // F2585
  function make2585(env) {
    return H.capture(function module2584(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_sameSessionFields = make17534(void 0);
      scope[0] = fn_sameSessionFields;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chatShellSnapshot = make17537(void 0);
      exports.createChatSessionSource = make17535(scope);
      exports.createSessionSelector = make17536(scope);
      exports.sameSessionFields = fn_sameSessionFields;
      return void 0;
    }, env);
  }

  // F17534 · sameSessionFields
  function make17534(env) {
    return H.capture(function sameSessionFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r6 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.is;
      r2 = Reflect.apply(r2, r3, [r5, r6]);
      if (!(r2)) {
        if (r5) {
          if (r6) {
            if (!(!(typeof r5 === "object"))) {
              if (!(!(typeof r6 === "object"))) {
                r2 = H.scope(env);
                r2[0] = r5;
                r2[1] = r6;
                r4 = H.globalValue("Object");
                r3 = r4.keys;
                r4 = Reflect.apply(r3, r4, [r5]);
                r3 = r4.length;
                r5 = H.globalValue("Object");
                r1 = r5.keys;
                r1 = Reflect.apply(r1, r5, [r6]);
                r1 = r1.length;
                r1 = r3 === r1;
                if (r1) {
                  r3 = r4.every;
                  r2 = make27922(r2);
                  r1 = Reflect.apply(r3, r4, [r2]);
                }
                return r1;
              }
            }
          }
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17535 · createChatSessionSource
  function make17535(env) {
    return H.capture(function createChatSessionSource() {
      const scope = H.scope(env);
      scope[0] = null;
      scope[1] = null;
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[2] = value2;
      const value3 = {getSnapshot: null, stage: null, publish: null, subscribe: null};
      value3.getSnapshot = make27923(scope);
      value3.stage = make27924(scope);
      const publish = make27925(scope);
      // Keep the last published snapshot stable for parked consumers.
      // The runtime can stage any number of frames while off screen.
      let visible = true;
      value3.publish = () => { if (visible) publish(); };
      value3.setVisible = next => {
        if (visible === next) return;
        visible = next;
        if (visible) publish();
      };
      value3.subscribe = make27926(scope);
      return value3;
    }, env);
  }

  // F17536 · createSessionSelector
  function make17536(env) {
    return H.capture(function createSessionSelector(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = false;
      return make27927(scope);
    }, env);
  }

  // F17537 · chatShellSnapshot
  function make17537(env) {
    return H.capture(function chatShellSnapshot(arg1) {
      const get_title = arg1.title;
      const get_running = arg1.running;
      const get_runningTurn = arg1.runningTurn;
      const get_interrupted = arg1.interrupted;
      const get_jobs = arg1.jobs;
      const get_pendingQuestion = arg1.pendingQuestion;
      const get_pendingApproval = arg1.pendingApproval;
      const get_loading = arg1.loading;
      const get_historySettled = arg1.historySettled;
      const get_contentSettled = arg1.contentSettled;
      const get_historyBehind = arg1.historyBehind;
      const get_error = arg1.error;
      const get_streamState = arg1.streamState;
      const get_hasMessages = arg1.hasMessages;
      const get_dockQueue = arg1.dockQueue;
      const get_queueActive = arg1.queueActive;
      const get_queuedImmediate = arg1.queuedImmediate;
      const get_historyWorkflowRuns = arg1.historyWorkflowRuns;
      const get_queueError = arg1.queueError;
      const get_handleQueueAction = arg1.handleQueueAction;
      const get_handleQueueError = arg1.handleQueueError;
      const get_clearQueueError = arg1.clearQueueError;
      const get_answerApproval = arg1.answerApproval;
      const get_answerQuestion = arg1.answerQuestion;
      const get_setInput = arg1.setInput;
      const get_getAttachments = arg1.getAttachments;
      const get_setAttachments = arg1.setAttachments;
      const get_send = arg1.send;
      const get_showPendingRow = arg1.showPendingRow;
      const get_dropPendingRow = arg1.dropPendingRow;
      const get_pickImage = arg1.pickImage;
      const get_captureImage = arg1.captureImage;
      const get_attachRecentPhoto = arg1.attachRecentPhoto;
      const get_removeAttachment = arg1.removeAttachment;
      const get_retryAttachment = arg1.retryAttachment;
      const get_stop = arg1.stop;
      const get_continueFailed = arg1.continueFailed;
      const get_retry = arg1.retry;
      const value = {title: null, running: null, runningTurn: null, interrupted: null, jobs: null, pendingQuestion: null, pendingApproval: null, loading: null, historySettled: null, contentSettled: null, historyBehind: null, error: null, streamState: null, hasMessages: null, dockQueue: null, queueActive: null, queuedImmediate: null, historyWorkflowRuns: null, queueError: null, handleQueueAction: null, handleQueueError: null, clearQueueError: null, answerApproval: null, answerQuestion: null, setInput: null, getAttachments: null, setAttachments: null, send: null, showPendingRow: null, dropPendingRow: null, pickImage: null, captureImage: null, attachRecentPhoto: null, removeAttachment: null, retryAttachment: null, stop: null, continueFailed: null, retry: null};
      value.title = get_title;
      value.running = get_running;
      value.runningTurn = get_runningTurn;
      value.interrupted = get_interrupted;
      value.jobs = get_jobs;
      value.pendingQuestion = get_pendingQuestion;
      value.pendingApproval = get_pendingApproval;
      value.loading = get_loading;
      value.historySettled = get_historySettled;
      value.contentSettled = get_contentSettled;
      value.historyBehind = get_historyBehind;
      value.error = get_error;
      value.streamState = get_streamState;
      value.hasMessages = get_hasMessages;
      value.dockQueue = get_dockQueue;
      value.queueActive = get_queueActive;
      value.queuedImmediate = get_queuedImmediate;
      value.historyWorkflowRuns = get_historyWorkflowRuns;
      value.queueError = get_queueError;
      value.handleQueueAction = get_handleQueueAction;
      value.handleQueueError = get_handleQueueError;
      value.clearQueueError = get_clearQueueError;
      value.answerApproval = get_answerApproval;
      value.answerQuestion = get_answerQuestion;
      value.setInput = get_setInput;
      value.getAttachments = get_getAttachments;
      value.setAttachments = get_setAttachments;
      value.send = get_send;
      value.showPendingRow = get_showPendingRow;
      value.dropPendingRow = get_dropPendingRow;
      value.pickImage = get_pickImage;
      value.captureImage = get_captureImage;
      value.attachRecentPhoto = get_attachRecentPhoto;
      value.removeAttachment = get_removeAttachment;
      value.retryAttachment = get_retryAttachment;
      value.stop = get_stop;
      value.continueFailed = get_continueFailed;
      value.retry = get_retry;
      return value;
    }, env);
  }

  // F27922
  function make27922(env) {
    return H.capture(function fn27922(arg1) {
      const global_Object = H.globalValue("Object");
      const get_is = global_Object.is;
      const value = env[0];
      const value2 = value[arg1];
      const value3 = env[1];
      const value4 = value3[arg1];
      return Reflect.apply(get_is, global_Object, [value2, value4]);
    }, env);
  }

  // F27923 · getSnapshot
  function make27923(env) {
    return H.capture(function getSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[0];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[1];
      }
      if (!(r1)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r5 = "Chat session runtime must render before its consumers";
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F27924 · stage
  function make27924(env) {
    return H.capture(function stage(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F27925 · publish
  function make27925(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = r1[1];
              if (!r4) { block = 79; continue; }
              r0 = env.p;
              r3 = r0[0];
              r2 = r1[0];
              r0 = void 0;
              r2 = Reflect.apply(r3, r0, [r2, r4]);
              if (r2) { block = 79; continue; }
              r2 = r1[1];
              r1[0] = r2;
              r3 = r1[2];
              r1 = r3;
              r2 = H.begin(r1);
            case 50:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 77; continue; }
              handler = 70;
              r3 = Reflect.apply(r3, r0, []);
              block = 50; continue;
            case 70:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 77:
              handler = -1;
              return r0;
            case 79:
              handler = -1;
              r0 = void 0;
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

  // F27926 · subscribe
  function make27926(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make34549(scope);
    }, env);
  }

  // F27927
  function make27927(env) {
    return H.capture(function fn27927(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            r0 = void 0;
            r2 = arg1;
            r2 = Reflect.apply(r3, r0, [r2]);
            r0 = r1[2];
            if (!r0) { block = 171; continue; }
            r8 = r1[1];
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r3 = r5.is;
            r5 = Reflect.apply(r3, r5, [r8, r2]);
            r3 = true;
            if (r5) { block = 168; continue; }
            r3 = false;
            if (!r8) { block = 168; continue; }
            r3 = false;
            if (!r2) { block = 168; continue; }
            r3 = false;
            if (!(typeof r8 === "object")) { block = 168; continue; }
            r3 = false;
            if (!(typeof r2 === "object")) { block = 168; continue; }
            r5 = H.scope(null);
            r5[0] = r8;
            r5[1] = r2;
            r7 = H.globalValue("Object");
            r6 = r7.keys;
            r7 = Reflect.apply(r6, r7, [r8]);
            r6 = r7.length;
            r8 = H.globalValue("Object");
            r4 = r8.keys;
            r4 = Reflect.apply(r4, r8, [r2]);
            r4 = r4.length;
            r4 = r6 === r4;
            if (!r4) { block = 165; continue; }
            r6 = r7.every;
            r5 = make27922(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 165:
            r3 = r4;
          case 168:
            if (r3) { block = 181; continue; }
          case 171:
            r1[1] = r2;
            r0 = true;
            r1[2] = r0;
          case 181:
            r1 = r1[1];
            return r1;
        }
      }
    }, env);
  }

  // F34549
  function make34549(env) {
    return H.capture(function fn34549() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2585(void 0);
};
