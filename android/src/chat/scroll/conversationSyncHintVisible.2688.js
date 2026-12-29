// Metro 2688 · conversationSyncHintVisible
module.exports = function(H) {
  // F2689
  function make2689(env) {
    return H.capture(function module2688(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CONVERSATION_LOADING_KEY = void 0;
      exports.CONVERSATION_STALLED_KEY = void 0;
      exports.CONVERSATION_STALLED_LOADING_KEY = void 0;
      exports.CONVERSATION_SYNCING_KEY = void 0;
      exports.CONVERSATION_SYNC_PATIENCE_MS = void 0;
      exports.CONVERSATION_SYNC_SHOW_DELAY_MS = void 0;
      exports.conversationSyncHintVisible = make17950(void 0);
      exports.conversationSyncLabel = make17952(scope);
      exports.conversationSyncTone = make17951(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_SYNC_NOTICE_SHOW_DELAY_MS = imported.SYNC_NOTICE_SHOW_DELAY_MS;
      exports.CONVERSATION_SYNC_SHOW_DELAY_MS = get_SYNC_NOTICE_SHOW_DELAY_MS;
      exports.CONVERSATION_SYNC_PATIENCE_MS = 8000;
      scope[0] = 8000;
      exports.CONVERSATION_LOADING_KEY = "misc.conversation.loading";
      scope[1] = "misc.conversation.loading";
      exports.CONVERSATION_SYNCING_KEY = "misc.conversation.syncing";
      scope[2] = "misc.conversation.syncing";
      exports.CONVERSATION_STALLED_KEY = "misc.conversation.stalled";
      scope[3] = "misc.conversation.stalled";
      exports.CONVERSATION_STALLED_LOADING_KEY = "misc.conversation.stalledLoading";
      scope[4] = "misc.conversation.stalledLoading";
      return void 0;
    }, env);
  }

  // F17950 · conversationSyncHintVisible
  function make17950(env) {
    return H.capture(function conversationSyncHintVisible(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.hasSession;
      if (r1) {
        r3 = r2.synced;
        r1 = !r3;
      }
      if (r1) {
        r2 = r2.listPositioning;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F17951 · conversationSyncTone
  function make17951(env) {
    return H.capture(function conversationSyncTone(arg1) {
      var r0, r1, r2;
      r1 = env;
      r0 = r1[0];
      r1 = arg1;
      r0 = r1 >= r0;
      r1 = "syncing";
      if (r0) {
        r1 = "stalled";
      }
      return r1;
    }, env);
  }

  // F17952 · conversationSyncLabel
  function make17952(env) {
    return H.capture(function conversationSyncLabel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg2;
      r2 = arg3;
      r5 = "stalled";
      r4 = arg1;
      if (!(r4 === r5)) {
        if (!(r1)) {
          r4 = r3[1];
        } else {
          r4 = r3[2];
        }
        r0 = void 0;
        r4 = Reflect.apply(r2, r0, [r4]);
        return r4;
      }
      if (!(r1)) {
        r1 = r3[4];
      } else {
        r1 = r3[3];
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2689(void 0);
};
