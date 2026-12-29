// Metro 2118 · useLocalChat
module.exports = function(H) {
  // F2119
  function make2119(env) {
    return H.capture(function module2118(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14862(scope);
      scope[5] = make14863(scope);
      scope[6] = make14864(scope);
      scope[7] = make14865(scope);
      scope[8] = make14866(scope);
      scope[9] = make14867(scope);
      scope[10] = make14868(scope);
      scope[11] = make14869(scope);
      scope[12] = make14870(scope);
      scope[13] = make14871(scope);
      scope[15] = make14872(scope);
      scope[17] = make14873(scope);
      scope[18] = make14874(scope);
      scope[19] = make14875(scope);
      scope[20] = make14876(scope);
      scope[21] = make14877(scope);
      scope[22] = make14878(void 0);
      scope[23] = make14879(scope);
      scope[24] = make14880(scope);
      scope[25] = make14881(scope);
      scope[26] = make14882(scope);
      scope[27] = make14883(scope);
      scope[28] = make14884(scope);
      scope[29] = make14885(scope);
      scope[30] = make14886(scope);
      scope[31] = make14887(scope);
      scope[32] = make14888(scope);
      scope[33] = make14889(scope);
      scope[34] = make14890(scope);
      scope[37] = make14891(scope);
      scope[38] = make14892(scope);
      scope[39] = make14893(scope);
      scope[40] = make14894(void 0);
      scope[41] = make14895(void 0);
      scope[42] = make14896(scope);
      scope[43] = make14897(scope);
      scope[44] = make14898(scope);
      scope[45] = make14899(scope);
      scope[46] = make14901(scope);
      scope[47] = make14902(scope);
      scope[48] = make14903(scope);
      scope[51] = make14904(scope);
      scope[52] = make14905(scope);
      scope[53] = make14906(scope);
      scope[54] = make14907(scope);
      scope[55] = make14908(scope);
      scope[56] = make14909(scope);
      scope[57] = make14910(scope);
      scope[58] = make14911(scope);
      scope[59] = make14912(scope);
      scope[60] = make14913(scope);
      scope[61] = make14917(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.disposeLocalChat = make14914(scope);
      exports.getLocalChatApi = make14915(scope);
      exports.resumeLocalAgentRuns = make14900(scope);
      exports.useLocalChat = make14916(scope);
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
      const global_Set = H.globalValue("Set");
      const value6 = ["timeout", "aborted", "empty", "failed", "no-channel", "no-model", "attachment-read", "attachment-save", "attachment-unsupported", "context-too-large", "interrupted", "storage", "host-model-failed", "network", "offline"];
      const value7 = Reflect.construct(global_Set, [value6]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[14] = value8;
      const global_Set2 = H.globalValue("Set");
      const value9 = ["tools-unsupported", "tool-unsupported", "tool-calls-unsupported", "host-tools-unsupported"];
      const value10 = Reflect.construct(global_Set2, [value9]);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[16] = value11;
      scope[35] = 8;
      scope[36] = null;
      const global_Set3 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set3, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[49] = value13;
      const global_Map = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[50] = value15;
      return void 0;
    }, env);
  }

  // F14862 · configModule
  function make14862(env) {
    return H.capture(function configModule() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      return value(value3);
    }, env);
  }

  // F14863 · settingsModule
  function make14863(env) {
    return H.capture(function settingsModule() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      return value(value3);
    }, env);
  }

  // F14864 · searchModule
  function make14864(env) {
    return H.capture(function searchModule() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      return value(value3);
    }, env);
  }

  // F14865 · searchPrefsModule
  function make14865(env) {
    return H.capture(function searchPrefsModule() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      return value(value3);
    }, env);
  }

  // F14866 · freezeModule
  function make14866(env) {
    return H.capture(function freezeModule() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      return value(value3);
    }, env);
  }

  // F14867 · runtimeFor
  function make14867(env) {
    return H.capture(function runtimeFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r5 = arg1;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[8];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r2 = r1.localChatRuntimes;
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r5]);
      if (!(r1)) {
        r6 = H.scope(env);
        r2 = {chatId: null, messages: null, attachments: null, activeLeafId: null, sending: false, errorCode: "", loadingHistory: true, loadError: "", contextTrimmed: false, stopping: false, controller: null, loaded: false, loading: null, listeners: null, disposed: null, dirty: false, unsubscribeFreeze: null, api: null};
        r2.chatId = r5;
        r7 = [];
        r2.messages = r7;
        r7 = globalThis;
        r8 = H.globalValue("Map");
        r9 = void 0;
        r12 = r9;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r9;
        r2.attachments = r8;
        r7 = H.globalValue("Set");
        r8 = void 0;
        r12 = r8;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r8;
        r2.listeners = r7;
        r7 = r3[9];
        r7 = Reflect.apply(r4, r0, [r7]);
        r7 = r7.isLocalChatDeleted;
        r7 = Reflect.apply(r7, r0, [r5]);
        r2.disposed = r7;
        r7 = {};
        r2.api = r7;
        r6[0] = r2;
        r8 = H.scope(env);
        r8[0] = r2;
        r7 = {messages: null, tree: null, sending: null, errorCode: null, loading: null, loadError: null, contextTrimmed: null, send: null, stop: null, regenerate: null, editAndResend: null, switchSibling: null, selectNode: null, reload: null};
        r9 = r3[8];
        r9 = Reflect.apply(r4, r0, [r9]);
        r9 = r9.localMessageViews;
        r9 = Reflect.apply(r9, r0, [r2]);
        r7.messages = r9;
        r9 = r3[8];
        r9 = Reflect.apply(r4, r0, [r9]);
        r9 = r9.localMessageTree;
        r9 = Reflect.apply(r9, r0, [r2]);
        r7.tree = r9;
        r9 = r2.sending;
        r7.sending = r9;
        r9 = r2.errorCode;
        r7.errorCode = r9;
        r9 = r2.loadingHistory;
        r7.loading = r9;
        r9 = r2.loadError;
        r7.loadError = r9;
        r9 = r2.contextTrimmed;
        r7.contextTrimmed = r9;
        r9 = make25539(r8);
        r7.send = r9;
        r9 = make25540(r8);
        r7.stop = r9;
        r9 = make25541(r8);
        r7.regenerate = r9;
        r9 = make25542(r8);
        r7.editAndResend = r9;
        r9 = make25543(r8);
        r7.switchSibling = r9;
        r9 = make25544(r8);
        r7.selectNode = r9;
        r8 = make25545(r8);
        r7.reload = r8;
        r2.api = r7;
        r7 = r2.disposed;
        if (!(r7)) {
          r7 = r3[7];
          r8 = Reflect.apply(r4, r0, [r7]);
          r7 = r8.subscribeStreamFrozen;
          r6 = make25538(r6);
          r6 = Reflect.apply(r7, r8, [r6]);
          r2.unsubscribeFreeze = r6;
          r3 = r3[8];
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.localChatRuntimes;
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r2]);
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F14868 · publish
  function make14868(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = r2.disposed;
              r0 = void 0;
              if (r1) { block = 112; continue; }
              r1 = env;
              r3 = r1[8];
              r4 = Reflect.apply(r3, r0, []);
              r3 = r4.isStreamFrozen;
              r3 = Reflect.apply(r3, r4, []);
              if (r3) { block = 102; continue; }
              r3 = false;
              r2.dirty = r3;
              r1 = r1[11];
              r1 = Reflect.apply(r1, r0, [r2]);
              r2.api = r1;
              r4 = r2.listeners;
              r1 = r4;
              r3 = H.begin(r1);
            case 73:
              handler = -1;
              r4 = r1;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 100; continue; }
              handler = 93;
              r4 = Reflect.apply(r4, r0, []);
              block = 73; continue;
            case 93:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 100:
              handler = -1;
              return r0;
            case 102:
              handler = -1;
              r1 = true;
              r2.dirty = r1;
              return r0;
            case 112:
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

  // F14869 · buildApi
  function make14869(env) {
    return H.capture(function buildApi(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {messages: null, tree: null, sending: null, errorCode: null, loading: null, loadError: null, contextTrimmed: null, send: null, stop: null, regenerate: null, editAndResend: null, switchSibling: null, selectNode: null, reload: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_localMessageViews = value5.localMessageViews;
      const value6 = get_localMessageViews(arg1);
      value.messages = value6;
      const value7 = value3[8];
      const value8 = value2(value7);
      const get_localMessageTree = value8.localMessageTree;
      const value9 = get_localMessageTree(arg1);
      value.tree = value9;
      const get_sending = arg1.sending;
      value.sending = get_sending;
      const get_errorCode = arg1.errorCode;
      value.errorCode = get_errorCode;
      const get_loadingHistory = arg1.loadingHistory;
      value.loading = get_loadingHistory;
      const get_loadError = arg1.loadError;
      value.loadError = get_loadError;
      const get_contextTrimmed = arg1.contextTrimmed;
      value.contextTrimmed = get_contextTrimmed;
      value.send = make25539(scope);
      value.stop = make25540(scope);
      value.regenerate = make25541(scope);
      value.editAndResend = make25542(scope);
      value.switchSibling = make25543(scope);
      value.selectNode = make25544(scope);
      value.reload = make25545(scope);
      return value;
    }, env);
  }

  // F14870 · ensureLoaded
  function make14870(env) {
    return H.capture(function ensureLoaded(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F14871 · _ensureLoaded
  function make14871(env) {
    return H.capture(function _ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25546(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14872 · shortCode
  function make14872(env) {
    return H.capture(function shortCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r3 = H.globalValue("Error");
            r0 = r1 instanceof r3;
            if (r0) { block = 33; continue; }
            r2 = H.globalValue("String");
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            block = 38; continue;
          case 33:
            r2 = r1.message;
          case 38:
            r1 = env;
            r3 = r1[14];
            r1 = r3.has;
            r1 = Reflect.apply(r1, r3, [r2]);
            if (r1) { block = 89; continue; }
            r3 = new RegExp("^http-\\d+$", "");
            r1 = r3.test;
            r3 = Reflect.apply(r1, r3, [r2]);
            r1 = "failed";
            if (!r3) { block = 92; continue; }
          case 89:
            r1 = r2;
          case 92:
            return r1;
        }
      }
    }, env);
  }

  // F14873 · isExplicitToolRejection
  function make14873(env) {
    return H.capture(function isExplicitToolRejection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r3 = H.globalValue("Error");
            r0 = r1 instanceof r3;
            if (r0) { block = 33; continue; }
            r2 = H.globalValue("String");
            r0 = void 0;
            r3 = Reflect.apply(r2, r0, [r1]);
            block = 38; continue;
          case 33:
            r3 = r1.message;
          case 38:
            r2 = env;
            r4 = r2[16];
            r2 = r4.has;
            r2 = Reflect.apply(r2, r4, [r3]);
            r5 = r3;
            if (r2) { block = 251; continue; }
            r3 = arg2;
            r2 = r4.has;
            r2 = Reflect.apply(r2, r4, [r3]);
            if (r2) { block = 251; continue; }
            r4 = new RegExp("function[_ ]?calling|tool calls? (?:are )?not supported|does not support (?:tools|tool calls|function)", "i");
            r2 = r4.test;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (r2) { block = 247; continue; }
            r2 = "http-400";
            if (!(r3 === r2)) { block = 243; continue; }
            if (!r1) { block = 134; continue; }
            if (typeof r1 === "object") { block = 136; continue; }
          case 134:
            r1 = {};
          case 136:
            r2 = r1.message;
            r3 = [];
            r3[0] = r2;
            r2 = r1.body;
            r3[1] = r2;
            r2 = r1.detail;
            r3[2] = r2;
            r1 = r1.data;
            r3[3] = r1;
            r2 = r3.flatMap;
            r0 = void 0;
            r1 = make25549(r0);
            r3 = Reflect.apply(r2, r3, [r1]);
            r2 = r3.join;
            r1 = " ";
            r2 = Reflect.apply(r2, r3, [r1]);
            r1 = r2.toLowerCase;
            r3 = Reflect.apply(r1, r2, []);
            r2 = new RegExp("\\btools?\\b|\\bfunctions?\\b|tool_calls", "");
            r1 = r2.test;
            r1 = Reflect.apply(r1, r2, [r3]);
            return r1;
          case 243:
            r0 = false;
            return r0;
          case 247:
            r0 = true;
            return r0;
          case 251:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F14874 · reportError
  function make14874(env) {
    return H.capture(function reportError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.disposed;
            if (r2) { block = 161; continue; }
            r2 = env;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[9];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.isLocalChatDeleted;
            r4 = r3.chatId;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 161; continue; }
            r4 = arg2;
            r5 = globalThis;
            r6 = H.globalValue("Error");
            r1 = r4 instanceof r6;
            if (r1) { block = 88; continue; }
            r5 = H.globalValue("String");
            r5 = Reflect.apply(r5, r0, [r4]);
            block = 93; continue;
          case 88:
            r5 = r4.message;
          case 93:
            r6 = r2[14];
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 141; continue; }
            r6 = new RegExp("^http-\\d+$", "");
            r4 = r6.test;
            r6 = Reflect.apply(r4, r6, [r5]);
            r4 = "failed";
            if (!r6) { block = 144; continue; }
          case 141:
            r4 = r5;
          case 144:
            r3.errorCode = r4;
            r2 = r2[10];
            r1 = Reflect.apply(r2, r0, [r3]);
            return r0;
          case 161:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F14875 · perform
  function make14875(env) {
    return H.capture(function perform(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F14876 · _perform
  function make14876(env) {
    return H.capture(function _perform() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25550(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14877 · targetFor
  function make14877(env) {
    return H.capture(function targetFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[12];
      r0 = void 0;
      r5 = Reflect.apply(r3, r0, [r1]);
      r4 = r5.getResolvedChatTarget;
      r1 = arg1;
      r1 = r1.chatId;
      r1 = Reflect.apply(r4, r5, [r1]);
      if (!(r1)) {
        r2 = r2[3];
        r3 = Reflect.apply(r3, r0, [r2]);
        r2 = r3.localAgentConfig;
        r2 = Reflect.apply(r2, r3, []);
        r4 = r2.channels;
        r3 = r4.some;
        r2 = make25551(r0);
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r2 = "no-channel";
        if (r3) {
          r2 = "no-model";
        }
        r3 = void 0;
        r7 = r3;
        r6 = r2;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F14878 · parentForNew
  function make14878(env) {
    return H.capture(function parentForNew(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r4 = r1.messages;
      r3 = r4.find;
      r2 = make25552(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r0 = r2 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r2.status;
      }
      r3 = "failed";
      if (!(r4 === r3)) {
        r1 = r1.activeLeafId;
      } else {
        r1 = r2.parentId;
      }
      return r1;
    }, env);
  }

  // F14879 · prepareRequest
  function make14879(env) {
    return H.capture(function prepareRequest(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F14880 · _prepareRequest
  function make14880(env) {
    return H.capture(function _prepareRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25553(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14881 · acceptUser
  function make14881(env) {
    return H.capture(function acceptUser(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F14882 · _acceptUser
  function make14882(env) {
    return H.capture(function _acceptUser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25554(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14883 · send
  function make14883(env) {
    return H.capture(function send(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F14884 · _send
  function make14884(env) {
    return H.capture(function _send() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25555(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14885 · regenerate
  function make14885(env) {
    return H.capture(function regenerate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F14886 · _regenerate
  function make14886(env) {
    return H.capture(function _regenerate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25556(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14887 · editAndResend
  function make14887(env) {
    return H.capture(function editAndResend(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F14888 · _editAndResend
  function make14888(env) {
    return H.capture(function _editAndResend() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25557(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14889 · startAssistant
  function make14889(env) {
    return H.capture(function startAssistant(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F14890 · _startAssistant
  function make14890(env) {
    return H.capture(function _startAssistant() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25558(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14891 · ensureBuiltinTools
  function make14891(env) {
    return H.capture(function ensureBuiltinTools(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r2 = r1[36];
              if (r2 === r0) { block = 56; continue; }
              handler = 50;
              r4 = r1[0];
              r2 = r1[1];
              r3 = r2[19];
              r2 = void 0;
              r3 = Reflect.apply(r4, r2, [r3]);
              r2 = r3.registerBuiltinTools;
              r2 = Reflect.apply(r2, r3, [r0]);
              r1[36] = r0;
              block = 52; continue;
            case 50:
              handler = -1;
              r0 = caught;
            case 52:
              handler = -1;
              r0 = void 0;
              return r0;
            case 56:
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

  // F14892 · injectToolsPrompt
  function make14892(env) {
    return H.capture(function injectToolsPrompt(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.toolsPromptSection;
      r3 = arg3;
      r2 = arg2;
      r9 = Reflect.apply(r4, r1, [r2, r3]);
      if (r9) {
        r4 = arg1;
        r3 = r4.findIndex;
        r2 = make25559(r1);
        r3 = Reflect.apply(r3, r4, [r2]);
        r0 = 0;
        if (!(r3 >= r0)) {
          r5 = r4.unshift;
          r2 = {role: "system", content: null};
          r2.content = r9;
          r2 = Reflect.apply(r5, r4, [r2]);
        } else {
          r2 = {};
          r11 = r4[r3];
          r12 = r2;
          r5 = H.spread(r12, r11);
          r5 = r4[r3];
          r8 = r5.content;
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r6 = "\n\n";
          r5 = "";
          r5 = Reflect.apply(r7, r5, [r8, r6, r9]);
          H.own(r2, "content", r5);
          r4[r3] = r2;
        }
      }
      return r1;
    }, env);
  }

  // F14893 · injectDeviceProfilePrompt
  function make14893(env) {
    return H.capture(function injectDeviceProfilePrompt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[21];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.buildDeviceProfilePromptSection;
      r2 = arg2;
      r9 = Reflect.apply(r3, r1, [r2]);
      if (r9) {
        r4 = arg1;
        r3 = r4.findIndex;
        r2 = make25559(r1);
        r3 = Reflect.apply(r3, r4, [r2]);
        r0 = 0;
        if (!(r3 >= r0)) {
          r5 = r4.unshift;
          r2 = {role: "system", content: null};
          r2.content = r9;
          r2 = Reflect.apply(r5, r4, [r2]);
        } else {
          r2 = {};
          r11 = r4[r3];
          r12 = r2;
          r5 = H.spread(r12, r11);
          r5 = r4[r3];
          r8 = r5.content;
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r6 = "\n\n";
          r5 = "";
          r5 = Reflect.apply(r7, r5, [r8, r6, r9]);
          H.own(r2, "content", r5);
          r4[r3] = r2;
        }
      }
      return r1;
    }, env);
  }

  // F14894 · stepLabel
  function make14894(env) {
    return H.capture(function stepLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r6 = arg2;
              r5 = void 0;
              r3 = void 0;
              r1 = void 0;
              r4 = ["deviceId", "task", "query", "name", "path", "id"];
              r2 = H.begin(r4);
            case 25:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 194; continue; }
              handler = 187;
              r7 = r6[r7];
              r3 = r7;
              if (!(typeof r7 === "string")) { block = 72; continue; }
              r8 = r3;
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 74; continue; }
            case 72:
              handler = 187;
              block = 25; continue;
            case 74:
              handler = 187;
              r4 = r3;
              r3 = r4.trim;
              r3 = Reflect.apply(r3, r4, []);
              r1 = r3;
              r3 = r3.length;
              r6 = 30;
              if (r3 > r6) { block = 106; continue; }
              r5 = r1;
              block = 151; continue;
            case 106:
              handler = 187;
              r4 = r1;
              r3 = r4.slice;
              r1 = 0;
              r6 = Reflect.apply(r3, r4, [r1, r6]);
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r4 = r1.concat;
              r3 = "…";
              r1 = "";
              r5 = Reflect.apply(r4, r1, [r6, r3]);
            case 151:
              handler = 187;
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r4 = r1.concat;
              r3 = " · ";
              r1 = "";
              r1 = Reflect.apply(r4, r1, [r0, r3, r5]);
              handler = -1;
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 187:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 194:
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

  // F14895 · parseToolArgs
  function make14895(env) {
    return H.capture(function parseToolArgs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r1 = void 0;
              r0 = r4.trim;
              r0 = Reflect.apply(r0, r4, []);
              if (r0) { block = 21; continue; }
              r0 = {};
              return r0;
            case 21:
              handler = 89;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r0 = r3.parse;
              r4 = Reflect.apply(r0, r3, [r4]);
              r1 = r4;
              r0 = null;
              if (!r4) { block = 87; continue; }
              r4 = r1;
              r0 = null;
              if (!(typeof r4 === "object")) { block = 87; continue; }
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r2 = r1;
              r2 = Reflect.apply(r4, r5, [r2]);
              r0 = null;
              if (r2) { block = 87; continue; }
              r0 = r1;
            case 87:
              handler = -1;
              return r0;
            case 89:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F14896 · toolResultAttachment
  function make14896(env) {
    return H.capture(function toolResultAttachment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 277; continue; }
            if (!(typeof r2 === "object")) { block = 277; continue; }
            r4 = r2.attachment;
            if (!r4) { block = 273; continue; }
            if (!(typeof r4 === "object")) { block = 273; continue; }
            r3 = r4.kind;
            r5 = r4.path;
            r2 = "image";
            if (r3 === r2) { block = 66; continue; }
            r2 = "file";
            if (!(r3 === r2)) { block = 269; continue; }
          case 66:
            if (!(typeof r5 === "string")) { block = 269; continue; }
            if (!r5) { block = 269; continue; }
            r2 = r4.id;
            if (!(typeof r2 === "string")) { block = 101; continue; }
            r2 = r4.id;
            if (r2) { block = 135; continue; }
          case 101:
            r2 = env;
            r6 = r2[0];
            r2 = r2[1];
            r2 = r2[17];
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.newLocalAgentAttachmentId;
            r6 = Reflect.apply(r2, r1, []);
            block = 140; continue;
          case 135:
            r6 = r4.id;
          case 140:
            r2 = {id: null, messageId: "", kind: null, name: null, size: null, path: null, remoteUrl: null};
            r2.id = r6;
            r2.kind = r3;
            r7 = r4.name;
            r3 = "";
            r6 = r3;
            if (!(typeof r7 === "string")) { block = 183; continue; }
            r6 = r4.name;
          case 183:
            r2.name = r6;
            r7 = r4.size;
            r6 = 0;
            if (!(typeof r7 === "number")) { block = 235; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r7 = r4.size;
            r7 = Reflect.apply(r8, r9, [r7]);
            r6 = 0;
            if (!r7) { block = 235; continue; }
            r6 = r4.size;
          case 235:
            r2.size = r6;
            r2.path = r5;
            r5 = r4.remoteUrl;
            if (!(typeof r5 === "string")) { block = 263; continue; }
            r3 = r4.remoteUrl;
          case 263:
            r2.remoteUrl = r3;
            return r2;
          case 269:
            r1 = null;
            return r1;
          case 273:
            r1 = null;
            return r1;
          case 277:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F14897 · mountToolAttachment
  function make14897(env) {
    return H.capture(function mountToolAttachment(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[44];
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

  // F14898 · _mountToolAttachment
  function make14898(env) {
    return H.capture(function _mountToolAttachment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25560(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[44] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14899 · subscribeTaskSettled
  function make14899(env) {
    return H.capture(function subscribeTaskSettled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r1[0] = r0;
              r3 = arg2;
              r0 = void 0;
              r2 = void 0;
              if (!r3) { block = 195; continue; }
              if (!(typeof r3 === "object")) { block = 195; continue; }
              handler = 191;
              r4 = env;
              r5 = r4[0];
              r4 = r4[1];
              r6 = r4[22];
              r2 = Reflect.apply(r5, r0, [r6]);
              r6 = r3.taskId;
              if (!(typeof r6 === "string")) { block = 74; continue; }
              r6 = r3.taskId;
              if (r6) { block = 149; continue; }
            case 74:
              handler = 191;
              r6 = r3.batchId;
              if (!(typeof r6 === "string")) { block = 147; continue; }
              r6 = r3.batchId;
              if (!r6) { block = 147; continue; }
              r8 = r3.batchId;
              r1[2] = r8;
              r7 = r2;
              r6 = r7.onBatchSettled;
              r4 = r4[23];
              r4 = Reflect.apply(r5, r0, [r4]);
              r4 = r4.localAgentText;
              r5 = Reflect.apply(r4, r0, []);
              r4 = make25562(r1);
              r4 = Reflect.apply(r6, r7, [r8, r4, r5]);
            case 147:
              handler = 191;
              block = 193; continue;
            case 149:
              handler = 191;
              r4 = r3.taskId;
              r1[1] = r4;
              r3 = r2;
              r2 = r3.createDeviceBridge;
              r3 = Reflect.apply(r2, r3, []);
              r2 = r3.onTaskSettled;
              r1 = make25561(r1);
              r1 = Reflect.apply(r2, r3, [r4, r1]);
              handler = -1;
              return r0;
            case 191:
              handler = -1;
              r1 = caught;
            case 193:
              handler = -1;
              return r0;
            case 195:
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

  // F14900 · resumeLocalAgentRuns
  function make14900(env) {
    return H.capture(function resumeLocalAgentRuns() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F14901 · _resumeLocalAgentRuns
  function make14901(env) {
    return H.capture(function _resumeLocalAgentRuns() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25563(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14902 · runStream
  function make14902(env) {
    return H.capture(function runStream(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F14903 · _runStream
  function make14903(env) {
    return H.capture(function _runStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25564(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14904 · queueTaskResult
  function make14904(env) {
    return H.capture(function queueTaskResult(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r1 = H.scope(null);
      r4 = arg1;
      r7 = arg2;
      r1[0] = r7;
      r6 = r2[49];
      r5 = r6.has;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r9 = r3.concat;
      r8 = "::";
      r3 = "";
      r3 = Reflect.apply(r9, r3, [r4, r8, r7]);
      r3 = Reflect.apply(r5, r6, [r3]);
      if (!(r3)) {
        r3 = r2[50];
        r2 = r3.get;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = [];
        }
        r5 = r2.some;
        r1 = make25565(r1);
        r1 = Reflect.apply(r5, r2, [r1]);
        if (!(r1)) {
          r6 = arg3;
          r5 = r2.push;
          r1 = {taskId: null, snapshot: null};
          r1.taskId = r7;
          r1.snapshot = r6;
          r1 = Reflect.apply(r5, r2, [r1]);
          r1 = r3.set;
          r1 = Reflect.apply(r1, r3, [r4, r2]);
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14905 · drainTaskResults
  function make14905(env) {
    return H.capture(function drainTaskResults(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r2 = r3.sending;
      if (!(r2)) {
        r2 = r3.disposed;
        if (!(r2)) {
          r4 = env;
          r5 = r4[0];
          r2 = r4[1];
          r2 = r2[9];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
          r5 = r2.isLocalChatDeleted;
          r2 = r3.chatId;
          r2 = Reflect.apply(r5, r0, [r2]);
          if (!(r2)) {
            r7 = r4[50];
            r5 = r7.get;
            r2 = r3.chatId;
            r5 = Reflect.apply(r5, r7, [r2]);
            r1 = null;
            r1 = r5 == r1;
            r2 = void 0;
            if (!(r1)) {
              r2 = r5.length;
            }
            if (!(r2)) {
              return r0;
            }
            r2 = r5.shift;
            r2 = Reflect.apply(r2, r5, []);
            r5 = r5.length;
            if (!(r5)) {
              r6 = r7.delete;
              r5 = r3.chatId;
              r5 = Reflect.apply(r6, r7, [r5]);
            }
            r5 = r4[53];
            r4 = r3.chatId;
            r3 = r2.taskId;
            r2 = r2.snapshot;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14906 · continueWithTaskResult
  function make14906(env) {
    return H.capture(function continueWithTaskResult(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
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

  // F14907 · _continueWithTaskResult
  function make14907(env) {
    return H.capture(function _continueWithTaskResult() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25566(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14908 · selectSibling
  function make14908(env) {
    return H.capture(function selectSibling(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[56];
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

  // F14909 · _selectSibling
  function make14909(env) {
    return H.capture(function _selectSibling() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25567(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[56] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14910 · activateNode
  function make14910(env) {
    return H.capture(function activateNode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[58];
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

  // F14911 · _activateNode
  function make14911(env) {
    return H.capture(function _activateNode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25568(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[58] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14912 · selectNode
  function make14912(env) {
    return H.capture(function selectNode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[60];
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

  // F14913 · _selectNode
  function make14913(env) {
    return H.capture(function _selectNode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25569(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[60] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14914 · disposeLocalChat
  function make14914(env) {
    return H.capture(function disposeLocalChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r4 = r1[0];
              r0 = r1[1];
              r2 = r0[8];
              r0 = void 0;
              r2 = Reflect.apply(r4, r0, [r2]);
              r4 = r2.localChatRuntimes;
              r2 = r4.get;
              r2 = Reflect.apply(r2, r4, [r3]);
              if (r2) { block = 46; continue; }
              return r0;
            case 46:
              handler = -1;
              r4 = true;
              r2.disposed = r4;
              r4 = r2.unsubscribeFreeze;
              r5 = null;
              if (r4 == r5) { block = 70; continue; }
              r4 = Reflect.apply(r4, r2, []);
            case 70:
              handler = -1;
              r4 = [];
              r2.messages = r4;
              r5 = r2.attachments;
              r4 = r5.clear;
              r4 = Reflect.apply(r4, r5, []);
              r4 = false;
              r2.sending = r4;
              r5 = r1[50];
              r4 = r5.delete;
              r4 = Reflect.apply(r4, r5, [r3]);
              r4 = r1[11];
              r4 = Reflect.apply(r4, r0, [r2]);
              r2.api = r4;
              r6 = r2.listeners;
              r4 = r6;
              r5 = H.begin(r4);
            case 145:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
              r7 = r5;
              if (r7 === r0) { block = 172; continue; }
              handler = 165;
              r6 = Reflect.apply(r6, r0, []);
              block = 145; continue;
            case 165:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 172:
              handler = -1;
              r4 = r2.listeners;
              r2 = r4.clear;
              r2 = Reflect.apply(r2, r4, []);
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[8];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.localChatRuntimes;
              r1 = r2.delete;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F14915 · getLocalChatApi
  function make14915(env) {
    return H.capture(function getLocalChatApi(arg1) {
      const value = env[9];
      const value2 = value(arg1);
      return value2.api;
    }, env);
  }

  // F14916 · useLocalChat
  function make14916(env) {
    return H.capture(function useLocalChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = H.scope(env);
            r10 = arg1;
            r6[0] = r10;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[28];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 11;
            r8 = Reflect.apply(r3, r1, [r0]);
            r3 = r8[0];
            if (!(r3 === r10)) { block = 59; continue; }
            r9 = r8[1];
            block = 84; continue;
          case 59:
            r3 = r2[9];
            r3 = Reflect.apply(r3, r1, [r10]);
            r0 = 0;
            r8[r0] = r10;
            r0 = 1;
            r8[r0] = r3;
            r9 = r3;
          case 84:
            r6[1] = r9;
            r4 = r8[2];
            r3 = r9.listeners;
            if (!(r4 === r3)) { block = 108; continue; }
            r7 = r8[3];
            block = 136; continue;
          case 108:
            r3 = make25570(r6);
            r4 = r9.listeners;
            r0 = 2;
            r8[r0] = r4;
            r0 = 3;
            r8[r0] = r3;
            r7 = r3;
          case 136:
            r4 = r8[4];
            r3 = r9.api;
            if (!(r4 === r3)) { block = 159; continue; }
            r5 = r8[5];
            r4 = r8[6];
            block = 201; continue;
          case 159:
            r3 = make25571(r6);
            r11 = make25572(r6);
            r12 = r9.api;
            r0 = 4;
            r8[r0] = r12;
            r0 = 5;
            r8[r0] = r3;
            r0 = 6;
            r8[r0] = r11;
            r4 = r11;
            r5 = r3;
          case 201:
            r3 = r2[3];
            r2 = r3.useSyncExternalStore;
            r2 = Reflect.apply(r2, r1, [r7, r5, r4]);
            r4 = r8[7];
            if (!(r4 === r10)) { block = 244; continue; }
            r4 = r8[8];
            if (!(r4 === r9)) { block = 244; continue; }
            r5 = r8[9];
            r4 = r8[10];
            block = 295; continue;
          case 244:
            r6 = make25573(r6);
            r7 = [];
            r7[0] = r10;
            r7[1] = r9;
            r0 = 7;
            r8[r0] = r10;
            r0 = 8;
            r8[r0] = r9;
            r0 = 9;
            r8[r0] = r6;
            r0 = 10;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 295:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r2;
        }
      }
    }, env);
  }

  // F14917 · _temp
  function make14917(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F25538
  function make25538(env) {
    return H.capture(function fn25538() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = r4.isStreamFrozen;
      r3 = Reflect.apply(r3, r4, []);
      if (!(r3)) {
        r3 = env;
        r3 = r3[0];
        r4 = r3.dirty;
        if (r4) {
          r2 = r2[10];
          r1 = Reflect.apply(r2, r0, [r3]);
        }
      }
      return r0;
    }, env);
  }

  // F25539 · send
  function make25539(env) {
    return H.capture(function send(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[27];
      const value2 = env[0];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F25540 · stop
  function make25540(env) {
    return H.capture(function stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      r2 = r1.sending;
      if (r2) {
        r0 = true;
        r1.stopping = r0;
        r2 = r1.controller;
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.abort;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25541 · regenerate
  function make25541(env) {
    return H.capture(function regenerate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const value3 = make33243(scope);
      return value(value2, value3);
    }, env);
  }

  // F25542 · editAndResend
  function make25542(env) {
    return H.capture(function editAndResend(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const value3 = make33244(scope);
      return value(value2, value3);
    }, env);
  }

  // F25543 · switchSibling
  function make25543(env) {
    return H.capture(function switchSibling(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[55];
      const value2 = env[0];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F25544 · selectNode
  function make25544(env) {
    return H.capture(function selectNode(arg1) {
      const get_p = env.p;
      const value = get_p[59];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F25545 · reload
  function make25545(env) {
    return H.capture(function reload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env.p;
      r2 = env;
      r3 = r2[0];
      r2 = H.scope(r4);
      r2[0] = r3;
      r5 = r3.disposed;
      if (!(r5)) {
        r5 = r4[0];
        r4 = r4[1];
        r6 = r4[9];
        r0 = void 0;
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.isLocalChatDeleted;
        r6 = r3.chatId;
        r6 = Reflect.apply(r7, r0, [r6]);
        if (!(r6)) {
          r6 = r3.loadingHistory;
          if (!(r6)) {
            r1 = false;
            r3.loaded = r1;
            r4 = r4[9];
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.runLocalChatOperation;
            r3 = r3.chatId;
            r2 = make25547(r2);
            r4 = Reflect.apply(r4, r0, [r3, r2]);
            r3 = r4.catch;
            r2 = make25548(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25546
  function make25546(env) {
    return H.capture(function fn25546(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33245(scope));
    }, env);
  }

  // F25547
  function make25547(env) {
    return H.capture(function fn25547() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F25548
  function make25548(env) {
    return H.capture(function fn25548() {
      return void 0;
    }, env);
  }

  // F25549
  function make25549(env) {
    return H.capture(function fn25549(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (typeof r2 === "string") { block = 59; continue; }
            if (!r2) { block = 22; continue; }
            if (typeof r2 === "object") { block = 28; continue; }
          case 22:
            r0 = [];
            block = 57; continue;
          case 28:
            r1 = globalThis;
            r3 = H.globalValue("JSON");
            r1 = r3.stringify;
            r3 = Reflect.apply(r1, r3, [r2]);
            r1 = [];
            r1[0] = r3;
            r0 = r1;
          case 57:
            block = 70; continue;
          case 59:
            r1 = [];
            r1[0] = r2;
            r0 = r1;
          case 70:
            return r0;
        }
      }
    }, env);
  }

  // F25550
  function make25550(env) {
    return H.capture(function fn25550(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33246(scope));
    }, env);
  }

  // F25551
  function make25551(env) {
    return H.capture(function fn25551(arg1) {
      const get_baseUrl = arg1.baseUrl;
      const get_trim = get_baseUrl.trim;
      return Reflect.apply(get_trim, get_baseUrl, []);
    }, env);
  }

  // F25552
  function make25552(env) {
    return H.capture(function fn25552(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_activeLeafId = value.activeLeafId;
      return get_id === get_activeLeafId;
    }, env);
  }

  // F25553
  function make25553(env) {
    return H.capture(function fn25553(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[14] = 0;
      scope[15] = 0;
      scope[12] = 0;
      return H.generator(make33247(scope));
    }, env);
  }

  // F25554
  function make25554(env) {
    return H.capture(function fn25554(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make33248(scope));
    }, env);
  }

  // F25555
  function make25555(env) {
    return H.capture(function fn25555(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make33249(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F25556
  function make25556(env) {
    return H.capture(function fn25556(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33250(scope));
    }, env);
  }

  // F25557
  function make25557(env) {
    return H.capture(function fn25557(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make33251(scope));
    }, env);
  }

  // F25558
  function make25558(env) {
    return H.capture(function fn25558(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make33252(scope));
    }, env);
  }

  // F25559
  function make25559(env) {
    return H.capture(function fn25559(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.role;
      r3 = "system";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.content;
        r0 = typeof r2 === "string";
      }
      return r0;
    }, env);
  }

  // F25560
  function make25560(env) {
    return H.capture(function fn25560(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33253(scope));
    }, env);
  }

  // F25561
  function make25561(env) {
    return H.capture(function fn25561(arg1) {
      const get_p = env.p;
      const value = get_p[53];
      const value2 = env[0];
      const value3 = env[1];
      value(value2, value3, arg1);
      return void 0;
    }, env);
  }

  // F25562
  function make25562(env) {
    return H.capture(function fn25562(arg1) {
      const get_p = env.p;
      const value = get_p[53];
      const value2 = env[0];
      const value3 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "batch:", [value3]);
      value(value2, value4, arg1);
      return void 0;
    }, env);
  }

  // F25563
  function make25563(env) {
    return H.capture(function fn25563() {
      const scope = H.scope(env);
      scope[20] = 0;
      scope[21] = 0;
      scope[18] = 0;
      return H.generator(make33254(scope));
    }, env);
  }

  // F25564
  function make25564(env) {
    return H.capture(function fn25564(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[26] = 0;
      scope[27] = 0;
      scope[24] = 0;
      return H.generator(make33255(scope));
    }, env);
  }

  // F25565
  function make25565(env) {
    return H.capture(function fn25565(arg1) {
      const get_taskId = arg1.taskId;
      const value = env[0];
      return get_taskId === value;
    }, env);
  }

  // F25566
  function make25566(env) {
    return H.capture(function fn25566(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33256(scope));
    }, env);
  }

  // F25567
  function make25567(env) {
    return H.capture(function fn25567(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33257(scope));
    }, env);
  }

  // F25568
  function make25568(env) {
    return H.capture(function fn25568(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33258(scope));
    }, env);
  }

  // F25569
  function make25569(env) {
    return H.capture(function fn25569(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33259(scope));
    }, env);
  }

  // F25570 · t1
  function make25570(env) {
    return H.capture(function t1(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_listeners = value.listeners;
      const get_add = get_listeners.add;
      Reflect.apply(get_add, get_listeners, [arg1]);
      return make33260(scope);
    }, env);
  }

  // F25571 · t2
  function make25571(env) {
    return H.capture(function t2() {
      const value = env[1];
      return value.api;
    }, env);
  }

  // F25572 · t3
  function make25572(env) {
    return H.capture(function t3() {
      const value = env[1];
      return value.api;
    }, env);
  }

  // F25573 · t4
  function make25573(env) {
    return H.capture(function t4() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_runLocalChatOperation = value4.runLocalChatOperation;
      const value5 = env[0];
      const value6 = make33261(env);
      const value7 = get_runLocalChatOperation(value5, value6);
      const get_catch = value7.catch;
      const value8 = get_p[61];
      Reflect.apply(get_catch, value7, [value8]);
      return void 0;
    }, env);
  }

  // F33243
  function make33243(env) {
    return H.capture(function fn33243() {
      const value = env.p.p;
      const value2 = value[29];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = env[0];
      return value2(value3, value4);
    }, env);
  }

  // F33244
  function make33244(env) {
    return H.capture(function fn33244() {
      const value = env.p.p;
      const value2 = value[31];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = env[0];
      const value5 = env[1];
      return value2(value3, value4, value5);
    }, env);
  }

  // F33245 · ?anon_0_
  function make33245(env) {
    return H.capture(function fn33245(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 302; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r9 = env.p;
              r7 = H.scope(r9);
              r5 = r1[0];
              r7[0] = r5;
              r8 = r5.loaded;
              if (r8) { block = 207; continue; }
              r8 = r5.loading;
              if (r8) { block = 182; continue; }
              r8 = true;
              r5.loadingHistory = r8;
              r8 = "";
              r5.loadError = r8;
              r10 = r9[10];
              r8 = void 0;
              r10 = Reflect.apply(r10, r8, [r5]);
              r9 = r9[2];
              r9 = r9.default;
              r7 = make37145(r7);
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = Reflect.apply(r7, r8, []);
              r5.loading = r7;
              r8 = r5.loading;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 182:
              handler = 254;
              r7 = r5.loading;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 207:
              handler = 254;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 265:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33246 · ?anon_0_
  function make33246(env) {
    return H.capture(function fn33246(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 750; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = true;
              r11 = "";
              r10 = void 0;
              r9 = env.p;
              r8 = false;
              if (r14 === r7) { block = 716; continue; }
            case 57:
              handler = 668;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 417; continue; }
              if (r5 === r14) { block = 333; continue; }
              if (r4 === r14) { block = 206; continue; }
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 103; continue; }
              r1[5] = r5;
              block = 239; continue;
            case 103:
              handler = 668;
              r1[5] = r13;
              r14 = r1[2];
              r14 = r14[0];
              r14 = r14.controller;
              if (r14) { block = 178; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[0];
              r16.sending = r8;
              r16 = r14[0];
              r16.stopping = r8;
              r17 = r15[10];
              r16 = r14[0];
              r16 = Reflect.apply(r17, r10, [r16]);
              r15 = r15[52];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r10, [r14]);
            case 178:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 197:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 206:
              handler = 668;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r1[4];
              r6 = r16;
              r1[5] = r5;
              r15 = r15[18];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r10, [r14, r16]);
            case 239:
              handler = 668;
              r1[5] = r13;
              r14 = r1[2];
              r14 = r14[0];
              r14 = r14.controller;
              if (r14) { block = 314; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[0];
              r16.sending = r8;
              r16 = r14[0];
              r16.stopping = r8;
              r17 = r15[10];
              r16 = r14[0];
              r16 = Reflect.apply(r17, r10, [r16]);
              r15 = r15[52];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r10, [r14]);
            case 314:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 333:
              handler = 668;
              r15 = r1[2];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r15 = r15[0];
              r15 = r15.controller;
              if (r15) { block = 415; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r17 = r15[0];
              r17.sending = r8;
              r17 = r15[0];
              r17.stopping = r8;
              r18 = r16[10];
              r17 = r15[0];
              r17 = Reflect.apply(r18, r10, [r17]);
              r16 = r16[52];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r10, [r15]);
            case 415:
              handler = 668;
              throw r14;
            case 417:
              handler = 668;
              if (r3 === r5) { block = 659; continue; }
              if (r3 === r4) { block = 640; continue; }
              r1[3] = r9;
              r14 = H.scope(r9);
              r1[2] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r16 = r1[1];
              r14[1] = r16;
              r16 = r15.sending;
              if (r16) { block = 621; continue; }
              r16 = r15.disposed;
              if (r16) { block = 621; continue; }
              r17 = r9[0];
              r16 = r9[1];
              r18 = r16[9];
              r18 = Reflect.apply(r17, r10, [r18]);
              r19 = r18.isLocalChatDeleted;
              r18 = r15.chatId;
              r18 = Reflect.apply(r19, r10, [r18]);
              if (r18) { block = 621; continue; }
              r15.sending = r12;
              r15.errorCode = r11;
              r18 = r9[10];
              r18 = Reflect.apply(r18, r10, [r15]);
              r1[5] = r4;
              r16 = r16[9];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.runLocalChatOperation;
              r15 = r15.chatId;
              r17 = r9[2];
              r17 = r17.default;
              r14 = make37146(r14);
              r14 = Reflect.apply(r17, r10, [r14]);
              r15 = Reflect.apply(r16, r10, [r15, r14]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 621:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 640:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 659:
              handler = 668;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 668:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 707; continue; }
              if (r5 === r14) { block = 698; continue; }
              r1[6] = r4;
              block = 57; continue;
            case 698:
              handler = -1;
              r1[6] = r5;
              block = 57; continue;
            case 707:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 716:
              handler = -1;
              if (r3 === r5) { block = 748; continue; }
              if (r3 === r4) { block = 736; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 736:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 748:
              handler = -1;
              throw r0;
            case 750:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33247 · ?anon_0_
  function make33247(env) {
    return H.capture(function fn33247(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1215; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r19 = 4;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = "iterator.next() did not return an object";
              r14 = Symbol;
              r13 = "iterator is not an object";
              r12 = globalThis;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r20 === r7) { block = 1181; continue; }
            case 89:
              handler = 1133;
              r2 = r4;
              r1[15] = r4;
              r20 = r1[14];
              if (r18 === r20) { block = 960; continue; }
              if (r5 === r20) { block = 432; continue; }
              if (r4 === r20) { block = 412; continue; }
              if (r7 === r20) { block = 240; continue; }
              r29 = r1[9];
              r22 = r1[13];
              r6 = r22;
              r1[12] = r5;
              r28 = r8;
              r21 = H.method(r29, r28);
              if (r21 === r16) { block = 200; continue; }
              r20 = r1[9];
              r20 = Reflect.apply(r21, r20, [r22]);
              r29 = r20;
              r28 = r9;
              r21 = H.verify(r29, r28);
              r21 = r20.done;
              if (r21) { block = 191; continue; }
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r20;
            case 191:
              handler = 1133;
              r1[7] = r20;
              block = 845; continue;
            case 200:
              handler = 1133;
              r29 = r1[9];
              r28 = r10;
              r21 = H.method(r29, r28);
              if (r21 === r16) { block = 230; continue; }
              r20 = r1[9];
              r29 = Reflect.apply(r21, r20, []);
              r28 = r11;
              r20 = H.verify(r29, r28);
            case 230:
              handler = 1133;
              r29 = "yield* delegate must have a .throw() method";
              r20 = H.invalid(r29);
            case 240:
              handler = 1133;
              r1[12] = r4;
              if (r3 === r5) { block = 403; continue; }
              r1[6] = r0;
              if (r3 === r4) { block = 271; continue; }
              r1[12] = r5;
              r22 = r0;
              block = 797; continue;
            case 271:
              handler = 1133;
              r1[6] = r0;
              r1[12] = r5;
              r29 = r1[9];
              r28 = r10;
              r23 = H.method(r29, r28);
              if (r23 === r16) { block = 373; continue; }
              r21 = r1[9];
              r20 = r1[6];
              r20 = Reflect.apply(r23, r21, [r20]);
              r29 = r20;
              r28 = r11;
              r21 = H.verify(r29, r28);
              r21 = r20.done;
              if (r21) { block = 338; continue; }
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r20;
            case 338:
              handler = 1133;
              r21 = r20.value;
              r1[12] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 373:
              handler = 1133;
              r1[12] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 403:
              handler = 1133;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 412:
              handler = 1133;
              r20 = r1[13];
              r6 = r20;
              r1[12] = r18;
              r21 = r1[4];
              H.close(r21, true);
              throw r20;
            case 432:
              handler = 1133;
              if (r3 === r5) { block = 951; continue; }
              if (r3 === r4) { block = 932; continue; }
              r20 = r1[10];
              r20[3] = r0;
              r24 = H.globalValue("Map");
              r21 = r20[0];
              r29 = r21.attachments;
              r23 = void 0;
              r30 = r23;
              r21 = Reflect.construct(r24, [r29]);
              r21 = H.isObject(r21) ? r21 : r23;
              r20[4] = r21;
              r20 = r20[2];
              if (!r20) { block = 586; continue; }
              r20 = r1[10];
              r25 = r1[11];
              r24 = r20[4];
              r23 = r24.set;
              r21 = r20[2];
              r21 = r21.message;
              r21 = r21.id;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[14];
              r25 = Reflect.apply(r26, r16, [r25]);
              r26 = r25.preparedAttachmentViews;
              r25 = r20[2];
              r25 = r25.message;
              r25 = r25.id;
              r20 = r20[2];
              r20 = r20.attachments;
              r20 = Reflect.apply(r26, r16, [r25, r20]);
              r20 = Reflect.apply(r23, r24, [r21, r20]);
            case 586:
              handler = 1133;
              r20 = r1[10];
              r21 = r1[11];
              r24 = r21[0];
              r23 = r21[1];
              r23 = r23[13];
              r23 = Reflect.apply(r24, r16, [r23]);
              r26 = r23.selectContext;
              r25 = r20[1];
              r24 = r20[4];
              r23 = r20[3];
              r23 = r23.inputTokens;
              r23 = Reflect.apply(r26, r16, [r25, r24, r23]);
              r20[5] = r23;
              r23 = [];
              r20[6] = r23;
              r23 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r23, r16, [r21]);
              r20[7] = r21;
              r21 = make37147(r20);
              r20[8] = r21;
              r20 = r20[5];
              r20 = r20.messages;
              r1[5] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[5] = r21;
              r1[4] = r20;
            case 711:
              handler = 1133;
              r21 = r1[5];
              r20 = r1[4];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[4] = r20;
              if (r20 === r16) { block = 863; continue; }
              r20 = r1[10];
              r1[12] = r5;
              r20[9] = r21;
              r20 = r20[8];
              r21 = Reflect.apply(r20, r16, []);
              r20 = r14.iterator;
              r20 = r21[r20];
              r20 = Reflect.apply(r20, r21, []);
              r1[9] = r20;
              r29 = r20;
              r28 = r13;
              r21 = H.verify(r29, r28);
              r20 = r20.next;
              r1[8] = r20;
              r1[6] = r16;
              r22 = void 0;
            case 797:
              handler = 1133;
              r21 = r1[8];
              r20 = r1[9];
              r20 = Reflect.apply(r21, r20, [r22]);
              r29 = r20;
              r28 = r15;
              r21 = H.verify(r29, r28);
              r1[7] = r20;
              r21 = r20.done;
              if (r21) { block = 845; continue; }
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r20;
            case 845:
              handler = 1133;
              r20 = r1[7];
              r20 = r20.value;
              r1[12] = r18;
              block = 711; continue;
            case 863:
              handler = 1133;
              r20 = r1[10];
              r21 = {messages: null, outputTokens: null, trimmed: null};
              r22 = r20[6];
              r21.messages = r22;
              r22 = r20[3];
              r22 = r22.outputTokens;
              r21.outputTokens = r22;
              r20 = r20[5];
              r20 = r20.trimmed;
              r21.trimmed = r20;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 932:
              handler = 1133;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 951:
              handler = 1133;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 960:
              handler = 1133;
              if (r3 === r5) { block = 1124; continue; }
              if (r3 === r4) { block = 1105; continue; }
              r1[11] = r17;
              r21 = H.scope(r17);
              r1[10] = r21;
              r20 = r1[0];
              r21[0] = r20;
              r20 = r1[1];
              r22 = r1[2];
              r21[1] = r22;
              r22 = r1[3];
              r21[2] = r22;
              r21[3] = r16;
              r21[4] = r16;
              r21[5] = r16;
              r21[6] = r16;
              r21[7] = r16;
              r21[8] = r16;
              r21[9] = r16;
              r22 = r17[0];
              r21 = r17[1];
              r21 = r21[13];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.cachedContextLimits;
              r20 = r20.model;
              r21 = Reflect.apply(r21, r16, [r20]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1105:
              handler = 1133;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1124:
              handler = 1133;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1133:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[13] = r20;
              r20 = r1[12];
              if (r18 === r20) { block = 1172; continue; }
              if (r5 === r20) { block = 1163; continue; }
              r1[14] = r19;
              block = 89; continue;
            case 1163:
              handler = -1;
              r1[14] = r4;
              block = 89; continue;
            case 1172:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1181:
              handler = -1;
              if (r3 === r5) { block = 1213; continue; }
              if (r3 === r4) { block = 1201; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1201:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1213:
              handler = -1;
              throw r0;
            case 1215:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33248 · ?anon_0_
  function make33248(env) {
    return H.capture(function fn33248(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1604; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = globalThis;
              r5 = 1;
              r13 = false;
              r12 = 6;
              r11 = true;
              r10 = 4;
              r9 = 5;
              r8 = 7;
              if (r18 === r7) { block = 1570; continue; }
            case 67:
              handler = 1535;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r17 === r18) { block = 1200; continue; }
              if (r5 === r18) { block = 939; continue; }
              if (r4 === r18) { block = 786; continue; }
              if (r7 === r18) { block = 647; continue; }
              if (r10 === r18) { block = 436; continue; }
              if (r9 === r18) { block = 373; continue; }
              if (r12 === r18) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (!(r3 === r4)) { block = 185; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 151:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 160:
              handler = 1535;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r18 = r1[6];
              r19 = r18[6];
              if (r19) { block = 271; continue; }
            case 185:
              handler = 1535;
              r19 = r1[6];
              r21 = r19[0];
              r20 = r19[0];
              r23 = r20.messages;
              r22 = r23.filter;
              r20 = make37148(r19);
              r20 = Reflect.apply(r22, r23, [r20]);
              r21.messages = r20;
              r20 = r19[0];
              r22 = r20.attachments;
              r21 = r22.delete;
              r20 = r19[4];
              r20 = r20.id;
              r20 = Reflect.apply(r21, r22, [r20]);
              r20 = r19[0];
              r19 = r19[6];
              r20.activeLeafId = r19;
              block = 929; continue;
            case 271:
              handler = 1535;
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.setActiveLeaf;
              r19 = r18[0];
              r19 = r19.chatId;
              r18 = r18[6];
              r19 = Reflect.apply(r20, r15, [r19, r18]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 345:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 364:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 373:
              handler = 1535;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 404; continue; }
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 404:
              handler = 1535;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 427:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 436:
              handler = 1535;
              if (r3 === r5) { block = 638; continue; }
              if (r3 === r4) { block = 615; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r18[9] = r0;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r20.assertLocalChatActive;
              r20 = r18[0];
              r20 = r20.chatId;
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r18[0];
              r22 = r20.messages;
              r21 = r22.push;
              r20 = r18[8];
              r20 = Reflect.apply(r21, r22, [r20]);
              r20 = r18[0];
              r23 = r20.attachments;
              r22 = r23.set;
              r20 = r18[4];
              r21 = r20.id;
              r20 = r18[9];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r22 = r19[33];
              r30 = r18[0];
              r29 = r18[3];
              r19 = r18[4];
              r28 = r19.id;
              r27 = r18[5];
              r31 = void 0;
              r19 = Reflect.apply(r22, r31, [r30, r29, r28, r27]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 615:
              handler = 1535;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 638:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 647:
              handler = 1535;
              if (r3 === r5) { block = 777; continue; }
              if (r3 === r4) { block = 754; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r18[8] = r0;
              r18[7] = r11;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[14];
              r19 = Reflect.apply(r20, r15, [r19]);
              r21 = r19.savePreparedAttachments;
              r19 = r18[0];
              r20 = r19.chatId;
              r19 = r18[4];
              r19 = r19.id;
              r18 = r18[1];
              r19 = Reflect.apply(r21, r15, [r20, r19, r18]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 754:
              handler = 1535;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 777:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 786:
              handler = 1535;
              r18 = r1[6];
              r19 = r1[8];
              r6 = r19;
              r1[9] = r17;
              r18[10] = r19;
              r19 = r18[7];
              if (!r19) { block = 929; continue; }
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.isLocalChatDeleted;
              r18 = r18[0];
              r18 = r18.chatId;
              r18 = Reflect.apply(r19, r15, [r18]);
              if (r18) { block = 929; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.deleteLocalMessage;
              r18 = r18[4];
              r18 = r18.id;
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 929:
              handler = 1535;
              r18 = r1[6];
              r18 = r18[10];
              throw r18;
            case 939:
              handler = 1535;
              if (r3 === r5) { block = 1191; continue; }
              if (r3 === r4) { block = 1172; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r18[5] = r0;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.assertLocalChatActive;
              r19 = r18[0];
              r19 = r19.chatId;
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r18[0];
              r19 = r19.activeLeafId;
              r18[6] = r19;
              r18[7] = r13;
              r20 = r1[6];
              r18 = r1[7];
              r1[9] = r5;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.insertMessage;
              r18 = {id: null, chatId: null, role: null, text: null, at: null, parentId: null};
              r21 = r20[4];
              r21 = r21.id;
              r18.id = r21;
              r21 = r20[4];
              r21 = r21.chatId;
              r18.chatId = r21;
              r21 = r20[4];
              r21 = r21.role;
              r18.role = r21;
              r21 = r20[4];
              r21 = r21.text;
              r18.text = r21;
              r21 = r20[4];
              r21 = r21.at;
              r18.at = r21;
              r20 = r20[2];
              r18.parentId = r20;
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1172:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1191:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1200:
              handler = 1535;
              if (r3 === r5) { block = 1526; continue; }
              if (r3 === r4) { block = 1507; continue; }
              r1[7] = r16;
              r18 = H.scope(null);
              r1[6] = r18;
              r22 = r1[0];
              r18[0] = r22;
              r19 = r1[1];
              r23 = r1[2];
              r18[1] = r23;
              r20 = r1[3];
              r18[2] = r20;
              r21 = r1[4];
              r18[3] = r21;
              r18[4] = r15;
              r18[5] = r15;
              r18[6] = r15;
              r18[7] = r15;
              r18[8] = r15;
              r18[9] = r15;
              r24 = {id: null, chatId: null, role: "user", text: null, thinking: "", status: "done", errorCode: "", at: null, sort: 0, parentId: null};
              r26 = r16[0];
              r25 = r16[1];
              r25 = r25[17];
              r25 = Reflect.apply(r26, r15, [r25]);
              r25 = r25.newLocalAgentMessageId;
              r25 = Reflect.apply(r25, r15, []);
              r24.id = r25;
              r25 = r22.chatId;
              r24.chatId = r25;
              r24.text = r19;
              r25 = H.globalValue("Date");
              r19 = r25.now;
              r19 = Reflect.apply(r19, r25, []);
              r24.at = r19;
              r24.parentId = r20;
              r18[4] = r24;
              r1[5] = r17;
              r19 = r16[0];
              r18 = r16[1];
              r18 = r18[18];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.traceActivePath;
              r18 = r22.messages;
              r29 = Reflect.apply(r19, r15, [r18, r20]);
              r20 = [];
              r28 = r1[5];
              r30 = r20;
              r18 = H.append(r30, r29, r28);
              r1[5] = r18;
              H.own(r20, r18, r24, true);
              r18 = r1[5];
              r18 = r18 + r5;
              r1[5] = r18;
              r19 = r16[23];
              r18 = {message: null, attachments: null};
              r18.message = r24;
              r18.attachments = r23;
              r31 = void 0;
              r30 = r22;
              r29 = r21;
              r28 = r20;
              r27 = r18;
              r19 = Reflect.apply(r19, r31, [r30, r29, r28, r27]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1507:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1526:
              handler = 1535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1535:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[8] = r18;
              r18 = r1[9];
              if (r17 === r18) { block = 1561; continue; }
              r1[10] = r4;
              block = 67; continue;
            case 1561:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1570:
              handler = -1;
              if (r3 === r5) { block = 1602; continue; }
              if (r3 === r4) { block = 1590; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1590:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1602:
              handler = -1;
              throw r0;
            case 1604:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33249 · ?anon_0_
  function make33249(env) {
    return H.capture(function fn33249(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 507; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 470; continue; }
              handler = 459;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 337; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[3];
              r9 = r7[3];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 101:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 129:
              handler = 459;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 309; continue; }
              r7 = r1[3];
              r9 = r7[1];
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              if (r7) { block = 180; continue; }
              r7 = r1[3];
              r7 = r7[2];
              r7 = r7.length;
              if (r7 === r8) { block = 290; continue; }
            case 180:
              handler = 459;
              r7 = r1[3];
              r7 = r7[0];
              r7 = r7.sending;
              if (r7) { block = 290; continue; }
              r7 = r1[3];
              r7 = r7[0];
              r7 = r7.disposed;
              if (r7) { block = 290; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r9 = false;
              r7[3] = r9;
              r10 = r8[19];
              r9 = r7[0];
              r8 = r8[2];
              r11 = r8.default;
              r8 = void 0;
              r7 = make37149(r7);
              r7 = Reflect.apply(r11, r8, [r7]);
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 290:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 309:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 328:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 337:
              handler = 459;
              r5 = 1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(r7);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 400; continue; }
              r9 = [];
            case 400:
              handler = 459;
              r8[2] = r9;
              r8[3] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 431:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 450:
              handler = 459;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 459:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 470:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 493; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 493:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 505:
              handler = -1;
              throw r0;
            case 507:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F33250 · ?anon_0_
  function make33250(env) {
    return H.capture(function fn33250(arg1, arg2) {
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
              if (r0 === r4) { block = 518; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 481; continue; }
              handler = 470;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 228; continue; }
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
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 470;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[4] = r0;
              r12 = r8[33];
              r17 = r7[0];
              r16 = r7[3];
              r8 = r7[2];
              r15 = r8.parentId;
              r14 = r7[4];
              r18 = void 0;
              r7 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 200:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 219:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 228:
              handler = 470;
              r5 = 1;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 442; continue; }
              r12 = env.p;
              r1[3] = r12;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = r1[0];
              r8[0] = r11;
              r7 = r1[1];
              r8[1] = r7;
              r10 = void 0;
              r8[2] = r10;
              r8[3] = r10;
              r8[4] = r10;
              r13 = r11.messages;
              r9 = r13.find;
              r7 = make37150(r8);
              r7 = Reflect.apply(r9, r13, [r7]);
              r8[2] = r7;
              if (!r7) { block = 423; continue; }
              r13 = r7.role;
              r9 = "assistant";
              if (!(r13 === r9)) { block = 423; continue; }
              r9 = r12[21];
              r9 = Reflect.apply(r9, r10, [r11]);
              r8[3] = r9;
              r8 = r12[23];
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[18];
              r12 = Reflect.apply(r13, r10, [r12]);
              r13 = r12.traceActivePath;
              r12 = r11.messages;
              r7 = r7.parentId;
              r7 = Reflect.apply(r13, r10, [r12, r7]);
              r7 = Reflect.apply(r8, r10, [r11, r9, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 423:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 442:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 461:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 470:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 481:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 504; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 504:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 516:
              handler = -1;
              throw r0;
            case 518:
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

  // F33251 · ?anon_0_
  function make33251(env) {
    return H.capture(function fn33251(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 646; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 609; continue; }
              handler = 598;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r13 = 0;
              if (r13 === r7) { block = 287; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 121:
              handler = 598;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r7[5] = r0;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[9];
              r14 = void 0;
              r9 = Reflect.apply(r10, r14, [r9]);
              r10 = r9.assertLocalChatActive;
              r9 = r7[0];
              r9 = r9.chatId;
              r9 = Reflect.apply(r10, r14, [r9]);
              r12 = r8[25];
              r21 = r7[0];
              r9 = r7[2];
              r8 = r9.trim;
              r20 = Reflect.apply(r8, r9, []);
              r19 = r7[5];
              r8 = r7[3];
              r18 = r8.parentId;
              r17 = r7[4];
              r22 = void 0;
              r7 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 259:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 287:
              handler = 598;
              r5 = 1;
              if (r3 === r5) { block = 589; continue; }
              if (r3 === r4) { block = 570; continue; }
              r7 = env.p;
              r1[5] = r7;
              r11 = H.scope(null);
              r1[4] = r11;
              r12 = r1[0];
              r11[0] = r12;
              r15 = r1[1];
              r11[1] = r15;
              r14 = r1[2];
              r11[2] = r14;
              r9 = void 0;
              r11[3] = r9;
              r11[4] = r9;
              r11[5] = r9;
              r16 = r12.messages;
              r10 = r16.find;
              r8 = make37151(r11);
              r8 = Reflect.apply(r10, r16, [r8]);
              r11[3] = r8;
              if (!r8) { block = 551; continue; }
              r10 = r8.role;
              r8 = "user";
              if (!(r10 === r8)) { block = 551; continue; }
              r10 = r12.attachments;
              r8 = r10.get;
              r10 = Reflect.apply(r8, r10, [r15]);
              r1[3] = r10;
              r8 = null;
              if (!(r10 == r8)) { block = 439; continue; }
              r8 = [];
              r1[3] = r8;
            case 439:
              handler = 598;
              r8 = r1[3];
              r10 = r14.trim;
              r10 = Reflect.apply(r10, r14, []);
              if (r10) { block = 483; continue; }
              r10 = r8.length;
              if (!(r10 === r13)) { block = 483; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 483:
              handler = 598;
              r10 = r7[21];
              r10 = Reflect.apply(r10, r9, [r12]);
              r11[4] = r10;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.prepareCopiedAttachments;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 551:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 570:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 589:
              handler = 598;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 598:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 609:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 644; continue; }
              if (r3 === r4) { block = 632; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 632:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 644:
              handler = -1;
              throw r0;
            case 646:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33252 · ?anon_0_
  function make33252(env) {
    return H.capture(function fn33252(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 1149; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r5 = 1;
              r8 = 4;
              if (r13 === r7) { block = 1115; continue; }
            case 54:
              handler = 1080;
              r2 = r4;
              r1[9] = r4;
              r13 = r1[8];
              if (r12 === r13) { block = 824; continue; }
              if (r5 === r13) { block = 653; continue; }
              if (r4 === r13) { block = 507; continue; }
              if (r7 === r13) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (!(r3 === r4)) { block = 643; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 120:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 129:
              handler = 1080;
              if (r3 === r5) { block = 498; continue; }
              if (r3 === r4) { block = 475; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[9];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.assertLocalChatActive;
              r13 = r13[0];
              r13 = r13.chatId;
              r13 = Reflect.apply(r14, r10, [r13]);
              r1[7] = r12;
              r13 = r1[4];
              r14 = r1[5];
              r15 = r13[0];
              r17 = r15.messages;
              r16 = r17.push;
              r15 = r13[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r16 = r13[0];
              r15 = r13[3];
              r15 = r15.id;
              r16.activeLeafId = r15;
              r16 = r13[0];
              r15 = r13[2];
              r15 = r15.trimmed;
              r16.contextTrimmed = r15;
              r15 = H.globalValue("AbortController");
              r16 = void 0;
              r21 = r16;
              r15 = Reflect.construct(r15, []);
              r15 = H.isObject(r15) ? r15 : r16;
              r13[4] = r15;
              r16 = r13[0];
              r15 = r13[4];
              r16.controller = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[9];
              r14 = Reflect.apply(r15, r10, [r14]);
              r16 = r14.setLocalChatController;
              r14 = r13[0];
              r15 = r14.chatId;
              r14 = r13[4];
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              r13 = r13[0];
              r13 = r13.stopping;
              if (!r13) { block = 376; continue; }
              r13 = r1[4];
              r14 = r13[4];
              r13 = r14.abort;
              r13 = Reflect.apply(r13, r14, []);
            case 376:
              handler = 1080;
              r13 = r1[4];
              r14 = r1[5];
              r16 = r14[10];
              r15 = r13[0];
              r15 = Reflect.apply(r16, r10, [r15]);
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[9];
              r14 = Reflect.apply(r15, r10, [r14]);
              r16 = r14.runLocalChatOperation;
              r14 = r13[0];
              r15 = r14.chatId;
              r14 = make37152(r13);
              r15 = Reflect.apply(r16, r10, [r15, r14]);
              r14 = r15.catch;
              r13 = make37153(r13);
              r13 = Reflect.apply(r14, r15, [r13]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 475:
              handler = 1080;
              r1[7] = r12;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 498:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 507:
              handler = 1080;
              r13 = r1[4];
              r14 = r1[5];
              r15 = r1[6];
              r6 = r15;
              r1[7] = r12;
              r13[5] = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[9];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.isLocalChatDeleted;
              r13 = r13[0];
              r13 = r13.chatId;
              r13 = Reflect.apply(r14, r10, [r13]);
              if (r13) { block = 643; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[10];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.deleteLocalMessage;
              r13 = r13[3];
              r13 = r13.id;
              r14 = Reflect.apply(r14, r10, [r13]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 643:
              handler = 1080;
              r13 = r1[4];
              r13 = r13[5];
              throw r13;
            case 653:
              handler = 1080;
              if (r3 === r5) { block = 815; continue; }
              if (r3 === r4) { block = 796; continue; }
              r13 = r1[4];
              r13[3] = r0;
              r14 = r1[5];
              r1[7] = r5;
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[9];
              r15 = Reflect.apply(r16, r10, [r15]);
              r16 = r15.assertLocalChatActive;
              r15 = r13[0];
              r15 = r15.chatId;
              r15 = Reflect.apply(r16, r10, [r15]);
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[10];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.setActiveLeaf;
              r14 = r13[0];
              r14 = r14.chatId;
              r13 = r13[3];
              r13 = r13.id;
              r14 = Reflect.apply(r15, r10, [r14, r13]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 796:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 815:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 824:
              handler = 1080;
              if (r3 === r5) { block = 1071; continue; }
              if (r3 === r4) { block = 1052; continue; }
              r1[5] = r11;
              r13 = H.scope(r11);
              r1[4] = r13;
              r16 = r1[0];
              r13[0] = r16;
              r14 = r1[1];
              r13[1] = r14;
              r15 = r1[2];
              r14 = r1[3];
              r13[2] = r14;
              r13[3] = r10;
              r13[4] = r10;
              r14 = r11[0];
              r13 = r11[1];
              r13 = r13[9];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.assertLocalChatActive;
              r13 = r16.chatId;
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r11[0];
              r13 = r11[1];
              r13 = r13[10];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.insertMessage;
              r13 = {id: null, chatId: null, role: "assistant", status: "streaming", parentId: null, at: null};
              r18 = r11[0];
              r17 = r11[1];
              r17 = r17[17];
              r17 = Reflect.apply(r18, r10, [r17]);
              r17 = r17.newLocalAgentMessageId;
              r17 = Reflect.apply(r17, r10, []);
              r13.id = r17;
              r16 = r16.chatId;
              r13.chatId = r16;
              r13.parentId = r15;
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r15 = Reflect.apply(r15, r16, []);
              r13.at = r15;
              r14 = Reflect.apply(r14, r10, [r13]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 1052:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1071:
              handler = 1080;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1080:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[6] = r13;
              r13 = r1[7];
              if (r12 === r13) { block = 1106; continue; }
              r1[8] = r4;
              block = 54; continue;
            case 1106:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1115:
              handler = -1;
              if (r3 === r5) { block = 1147; continue; }
              if (r3 === r4) { block = 1135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1147:
              handler = -1;
              throw r0;
            case 1149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33253 · ?anon_0_
  function make33253(env) {
    return H.capture(function fn33253(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 554; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r6 === r7) { block = 520; continue; }
            case 51:
              handler = 492;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r11 === r6) { block = 288; continue; }
              if (r5 === r6) { block = 265; continue; }
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 233; continue; }
              r6 = r1[4];
              r6[2] = r0;
              r12 = r6[0];
              r13 = r12.attachments;
              r12 = r13.get;
              r6 = r6[1];
              r6 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r6;
              if (!(r6 == r8)) { block = 138; continue; }
              r6 = [];
              r1[3] = r6;
            case 138:
              handler = 492;
              r6 = r1[4];
              r12 = r1[5];
              r13 = r1[3];
              r6[3] = r13;
              r15 = r6[3];
              r14 = r15.push;
              r13 = r6[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r6[0];
              r16 = r13.attachments;
              r15 = r16.set;
              r14 = r6[1];
              r13 = r6[3];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r12 = r12[10];
              r6 = r6[0];
              r6 = Reflect.apply(r12, r10, [r6]);
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 233:
              handler = 492;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 256:
              handler = 492;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 265:
              handler = 492;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 288:
              handler = 492;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 464; continue; }
              r1[5] = r9;
              r13 = H.scope(null);
              r1[4] = r13;
              r6 = r1[0];
              r13[0] = r6;
              r6 = r1[1];
              r13[1] = r6;
              r12 = r1[2];
              r13[2] = r10;
              r13[3] = r10;
              r13 = r12.ok;
              if (r13) { block = 367; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: true, done: true};
              return r13;
            case 367:
              handler = 492;
              r13 = r9[42];
              r12 = r12.data;
              r12 = Reflect.apply(r13, r10, [r12]);
              if (r12) { block = 399; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: true, done: true};
              return r13;
            case 399:
              handler = 492;
              r1[6] = r5;
              r12.messageId = r6;
              r13 = r9[0];
              r6 = r9[1];
              r6 = r6[11];
              r6 = Reflect.apply(r13, r10, [r6]);
              r6 = r6.insertAttachment;
              r12 = Reflect.apply(r6, r10, [r12]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 464:
              handler = 492;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 483:
              handler = 492;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 492:
              handler = -1;
              r6 = caught;
              r12 = r1[6];
              if (r11 === r12) { block = 511; continue; }
              r1[7] = r5;
              block = 51; continue;
            case 511:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 520:
              handler = -1;
              if (r3 === r5) { block = 552; continue; }
              if (r3 === r4) { block = 540; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 540:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 552:
              handler = -1;
              throw r0;
            case 554:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F33254 · ?anon_0_
  function make33254(env) {
    return H.capture(function fn33254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[21];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2005; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r29 = r2;
              r7 = 3;
              r5 = 1;
              r28 = 5;
              r27 = 6;
              r26 = 7;
              r25 = 8;
              r24 = 10;
              r23 = 11;
              r22 = 13;
              r21 = 4;
              r20 = 0;
              r19 = 12;
              r18 = "iterator.next() did not return an object";
              r17 = void 0;
              r16 = "iterator.throw() did not return an object";
              r15 = "throw";
              r14 = env.p;
              r13 = 9;
              r12 = Symbol;
              r11 = "iterator is not an object";
              r10 = globalThis;
              r9 = "iterator.return() did not return an object";
              r8 = "return";
              if (r29 === r7) { block = 1971; continue; }
            case 116:
              handler = 1832;
              r2 = r4;
              r1[21] = r4;
              r29 = r1[20];
              switch (r29) {
                case 0: block = 1395; break;
                case 1: block = 1372; break;
                case 2: block = 1349; break;
                case 3: block = 1248; break;
                case 4: block = 707; break;
                case 5: block = 687; break;
                case 6: block = 664; break;
                case 7: block = 644; break;
                case 8: block = 624; break;
                case 9: block = 452; break;
                case 10: block = 337; break;
                case 11: block = 317; break;
                case 12: block = 145; break;
                default: block = 1543;
              }
              continue;
            case 145:
              handler = 1832;
              r1[18] = r13;
              if (r3 === r5) { block = 308; continue; }
              r1[10] = r0;
              if (r3 === r4) { block = 176; continue; }
              r1[18] = r25;
              r31 = r0;
              block = 1722; continue;
            case 176:
              handler = 1832;
              r1[10] = r0;
              r1[18] = r25;
              r36 = r1[13];
              r35 = r8;
              r32 = H.method(r36, r35);
              if (r32 === r17) { block = 278; continue; }
              r30 = r1[13];
              r29 = r1[10];
              r29 = Reflect.apply(r32, r30, [r29]);
              r36 = r29;
              r35 = r9;
              r30 = H.verify(r36, r35);
              r30 = r29.done;
              if (r30) { block = 243; continue; }
              r1[20] = r19;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 243:
              handler = 1832;
              r30 = r29.value;
              r1[18] = r20;
              r29 = r1[6];
              H.close(r29, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 278:
              handler = 1832;
              r1[18] = r20;
              r29 = r1[6];
              H.close(r29, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 308:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 317:
              handler = 1832;
              r29 = r1[19];
              r6 = r29;
              r1[18] = r20;
              r30 = r1[6];
              H.close(r30, true);
              throw r29;
            case 337:
              handler = 1832;
              r36 = r1[15];
              r32 = r1[19];
              r6 = r32;
              r1[18] = r27;
              r35 = r15;
              r30 = H.method(r36, r35);
              if (r30 === r17) { block = 412; continue; }
              r29 = r1[15];
              r29 = Reflect.apply(r30, r29, [r32]);
              r36 = r29;
              r35 = r16;
              r30 = H.verify(r36, r35);
              r30 = r29.done;
              if (r30) { block = 403; continue; }
              r1[20] = r13;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 403:
              handler = 1832;
              r1[9] = r29;
              block = 1144; continue;
            case 412:
              handler = 1832;
              r36 = r1[15];
              r35 = r8;
              r30 = H.method(r36, r35);
              if (r30 === r17) { block = 442; continue; }
              r29 = r1[15];
              r36 = Reflect.apply(r30, r29, []);
              r35 = r9;
              r29 = H.verify(r36, r35);
            case 442:
              handler = 1832;
              r36 = "yield* delegate must have a .throw() method";
              r29 = H.invalid(r36);
            case 452:
              handler = 1832;
              r1[18] = r26;
              if (r3 === r5) { block = 615; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 483; continue; }
              r1[18] = r27;
              r32 = r0;
              block = 1096; continue;
            case 483:
              handler = 1832;
              r1[8] = r0;
              r1[18] = r27;
              r36 = r1[15];
              r35 = r8;
              r33 = H.method(r36, r35);
              if (r33 === r17) { block = 585; continue; }
              r30 = r1[15];
              r29 = r1[8];
              r29 = Reflect.apply(r33, r30, [r29]);
              r36 = r29;
              r35 = r9;
              r30 = H.verify(r36, r35);
              r30 = r29.done;
              if (r30) { block = 550; continue; }
              r1[20] = r13;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 550:
              handler = 1832;
              r30 = r29.value;
              r1[18] = r20;
              r29 = r1[4];
              H.close(r29, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 585:
              handler = 1832;
              r1[18] = r20;
              r29 = r1[4];
              H.close(r29, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 615:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 624:
              handler = 1832;
              r29 = r1[19];
              r6 = r29;
              r1[18] = r20;
              r30 = r1[4];
              H.close(r30, true);
              throw r29;
            case 644:
              handler = 1832;
              r29 = r1[19];
              r6 = r29;
              r1[18] = r7;
              r30 = r1[2];
              H.close(r30, true);
              throw r29;
            case 664:
              handler = 1832;
              r1[18] = r20;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 687:
              handler = 1832;
              r29 = r1[19];
              r6 = r29;
              r1[18] = r20;
              r30 = r1[0];
              H.close(r30, true);
              throw r29;
            case 707:
              handler = 1832;
              if (r3 === r5) { block = 1239; continue; }
              if (r3 === r4) { block = 1216; continue; }
              r1[18] = r20;
              r33 = r1[17];
              r29 = r1[16];
              r30 = H.globalValue("Set");
              r34 = void 0;
              r37 = r34;
              r30 = Reflect.construct(r30, []);
              r30 = H.isObject(r30) ? r30 : r34;
              r33[1] = r30;
              r29 = r29[4];
              r30 = Reflect.apply(r29, r17, []);
              r29 = r30.localAgentConfig;
              r29 = Reflect.apply(r29, r30, []);
              r29 = r29.identities;
              r1[1] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[1] = r30;
              r1[0] = r29;
            case 800:
              handler = 1832;
              r30 = r1[1];
              r29 = r1[0];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[0] = r29;
              if (r29 === r17) { block = 927; continue; }
              r29 = r1[17];
              r1[18] = r7;
              r29[2] = r30;
              r29 = r29[2];
              r29 = r29.chats;
              r1[3] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[3] = r30;
              r1[2] = r29;
            case 860:
              handler = 1832;
              r30 = r1[3];
              r29 = r1[2];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[2] = r29;
              if (r29 === r17) { block = 921; continue; }
              r29 = r1[17];
              r1[18] = r28;
              r29[3] = r30;
              r33 = r29[1];
              r30 = r33.add;
              r29 = r29[3];
              r29 = r29.id;
              r29 = Reflect.apply(r30, r33, [r29]);
              r1[18] = r7;
              block = 860; continue;
            case 921:
              handler = 1832;
              r1[18] = r20;
              block = 800; continue;
            case 927:
              handler = 1832;
              r30 = r1[17];
              r29 = r1[16];
              r1[18] = r21;
              r33 = r29[0];
              r29 = r29[1];
              r29 = r29[22];
              r29 = Reflect.apply(r33, r17, [r29]);
              r30[4] = r29;
              r1[18] = r20;
              r29 = r1[17];
              r30 = make37154(r29);
              r29[5] = r30;
              r29 = r29[0];
              r29 = r29.batches;
              r1[5] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[5] = r30;
              r1[4] = r29;
            case 1005:
              handler = 1832;
              r30 = r1[5];
              r29 = r1[4];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[4] = r29;
              if (r29 === r17) { block = 1170; continue; }
              r29 = r1[17];
              r1[18] = r27;
              r29[6] = r30;
              r30 = r29[5];
              r29 = r29[6];
              r30 = Reflect.apply(r30, r17, [r29]);
              r29 = r12.iterator;
              r29 = r30[r29];
              r29 = Reflect.apply(r29, r30, []);
              r1[15] = r29;
              r36 = r29;
              r35 = r11;
              r30 = H.verify(r36, r35);
              r29 = r29.next;
              r1[14] = r29;
              r1[8] = r17;
              r32 = void 0;
            case 1096:
              handler = 1832;
              r30 = r1[14];
              r29 = r1[15];
              r29 = Reflect.apply(r30, r29, [r32]);
              r36 = r29;
              r35 = r18;
              r30 = H.verify(r36, r35);
              r1[9] = r29;
              r30 = r29.done;
              if (r30) { block = 1144; continue; }
              r1[20] = r13;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 1144:
              handler = 1832;
              r29 = r1[9];
              r29 = r29.value;
              r1[18] = r20;
              if (r29) { block = 1165; continue; }
              block = 1005; continue;
            case 1165:
              handler = 1832;
              block = 1005; continue;
            case 1170:
              handler = 1832;
              r29 = r1[17];
              r30 = make37155(r29);
              r29[7] = r30;
              r29 = r29[0];
              r29 = r29.runs;
              r1[7] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[7] = r30;
              r1[6] = r29;
              block = 1634; continue;
            case 1216:
              handler = 1832;
              r1[18] = r20;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1239:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1248:
              handler = 1832;
              if (r3 === r5) { block = 1340; continue; }
              if (r3 === r4) { block = 1317; continue; }
              r29 = r1[17];
              r29[0] = r0;
              r29 = r1[16];
              r1[18] = r4;
              r29 = r29[4];
              r30 = Reflect.apply(r29, r17, []);
              r29 = r30.ensureLocalAgentConfigLoaded;
              r30 = Reflect.apply(r29, r30, []);
              r1[20] = r21;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1317:
              handler = 1832;
              r1[18] = r20;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1340:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1349:
              handler = 1832;
              r1[18] = r20;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1372:
              handler = 1832;
              r1[18] = r20;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1395:
              handler = 1832;
              if (r3 === r5) { block = 1534; continue; }
              if (r3 === r4) { block = 1515; continue; }
              r1[16] = r14;
              r29 = H.scope(r14);
              r1[17] = r29;
              r29[0] = r17;
              r29[1] = r17;
              r29[2] = r17;
              r29[3] = r17;
              r29[4] = r17;
              r29[5] = r17;
              r29[6] = r17;
              r29[7] = r17;
              r29[8] = r17;
              r1[18] = r5;
              r30 = r14[0];
              r29 = r14[1];
              r29 = r29[24];
              r30 = Reflect.apply(r30, r17, [r29]);
              r29 = r30.loadPendingRuns;
              r30 = Reflect.apply(r29, r30, []);
              r1[20] = r7;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1515:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1534:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1543:
              handler = 1832;
              r36 = r1[13];
              r32 = r1[19];
              r6 = r32;
              r1[18] = r25;
              r35 = r15;
              r30 = H.method(r36, r35);
              if (r30 === r17) { block = 1792; continue; }
              r29 = r1[13];
              r29 = Reflect.apply(r30, r29, [r32]);
              r36 = r29;
              r35 = r16;
              r30 = H.verify(r36, r35);
              r30 = r29.done;
              if (r30) { block = 1612; continue; }
              r1[20] = r19;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 1612:
              handler = 1832;
              r1[11] = r29;
            case 1616:
              handler = 1832;
              r29 = r1[11];
              r29 = r29.value;
              r1[18] = r20;
              if (r29) { block = 1634; continue; }
              block = 1634; continue;
            case 1634:
              handler = 1832;
              r30 = r1[7];
              r29 = r1[6];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[6] = r29;
              if (r29 === r17) { block = 1773; continue; }
              r29 = r1[17];
              r1[18] = r25;
              r29[8] = r30;
              r30 = r29[7];
              r29 = r29[8];
              r30 = Reflect.apply(r30, r17, [r29]);
              r29 = r12.iterator;
              r29 = r30[r29];
              r29 = Reflect.apply(r29, r30, []);
              r1[13] = r29;
              r36 = r29;
              r35 = r11;
              r30 = H.verify(r36, r35);
              r29 = r29.next;
              r1[12] = r29;
              r1[10] = r17;
              r31 = void 0;
            case 1722:
              handler = 1832;
              r30 = r1[12];
              r29 = r1[13];
              r29 = Reflect.apply(r30, r29, [r31]);
              r36 = r29;
              r35 = r18;
              r30 = H.verify(r36, r35);
              r1[11] = r29;
              r30 = r29.done;
              if (r30) { block = 1616; continue; }
              r1[20] = r19;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              return r29;
            case 1773:
              handler = 1832;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1792:
              handler = 1832;
              r36 = r1[13];
              r35 = r8;
              r30 = H.method(r36, r35);
              if (r30 === r17) { block = 1822; continue; }
              r29 = r1[13];
              r36 = Reflect.apply(r30, r29, []);
              r35 = r9;
              r29 = H.verify(r36, r35);
            case 1822:
              handler = 1832;
              r36 = "yield* delegate must have a .throw() method";
              r29 = H.invalid(r36);
            case 1832:
              handler = -1;
              r29 = caught;
              r6 = r29;
              r1[19] = r29;
              r29 = r1[18];
              if (r20 === r29) { block = 1962; continue; }
              if (r5 === r29) { block = 1953; continue; }
              if (r4 === r29) { block = 1944; continue; }
              if (r7 === r29) { block = 1935; continue; }
              if (r21 === r29) { block = 1926; continue; }
              if (r28 === r29) { block = 1917; continue; }
              if (r27 === r29) { block = 1908; continue; }
              if (r26 === r29) { block = 1899; continue; }
              if (r25 === r29) { block = 1890; continue; }
              r1[20] = r22;
              block = 116; continue;
            case 1890:
              handler = -1;
              r1[20] = r23;
              block = 116; continue;
            case 1899:
              handler = -1;
              r1[20] = r24;
              block = 116; continue;
            case 1908:
              handler = -1;
              r1[20] = r25;
              block = 116; continue;
            case 1917:
              handler = -1;
              r1[20] = r26;
              block = 116; continue;
            case 1926:
              handler = -1;
              r1[20] = r27;
              block = 116; continue;
            case 1935:
              handler = -1;
              r1[20] = r28;
              block = 116; continue;
            case 1944:
              handler = -1;
              r1[20] = r4;
              block = 116; continue;
            case 1953:
              handler = -1;
              r1[20] = r5;
              block = 116; continue;
            case 1962:
              handler = -1;
              r2 = r7;
              r1[21] = r7;
              throw r6;
            case 1971:
              handler = -1;
              if (r3 === r5) { block = 2003; continue; }
              if (r3 === r4) { block = 1991; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1991:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2003:
              handler = -1;
              throw r0;
            case 2005:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[21] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33255 · ?anon_0_
  function make33255(env) {
    return H.capture(function fn33255(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[27];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5185; continue; }
              r0 = arg2;
              r3 = arg1;
              r48 = r2;
              r46 = 3;
              r45 = 20;
              r5 = 1;
              r44 = 5;
              r43 = 8;
              r42 = 9;
              r41 = 11;
              r40 = 13;
              r39 = 15;
              r38 = 16;
              r37 = 18;
              r36 = 0;
              r35 = null;
              r34 = void 0;
              r33 = false;
              r32 = 4;
              r31 = env.p;
              r30 = 22;
              r29 = "storage";
              r28 = 12;
              r27 = 21;
              r26 = "stopped";
              r25 = true;
              r24 = "done";
              r23 = "failed";
              r22 = 6;
              r21 = "localAgentChat.reply.stepLimit";
              r20 = globalThis;
              r19 = "";
              r18 = "\n\n";
              r17 = 14;
              r16 = "iterator.next() did not return an object";
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = 7;
              r12 = 10;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              r7 = 19;
              r6 = 17;
              if (r48 === r46) { block = 5151; continue; }
            case 179:
              handler = 5000;
              r2 = r4;
              r1[27] = r4;
              r48 = r1[26];
              switch (r48) {
                case 0: block = 4463; break;
                case 1: block = 4296; break;
                case 2: block = 4273; break;
                case 3: block = 3935; break;
                case 4: block = 2486; break;
                case 5: block = 2342; break;
                case 6: block = 2296; break;
                case 7: block = 1861; break;
                case 8: block = 1746; break;
                case 9: block = 1602; break;
                case 10: block = 1556; break;
                case 11: block = 1412; break;
                case 12: block = 1366; break;
                case 13: block = 1346; break;
                case 14: block = 889; break;
                case 15: block = 774; break;
                case 16: block = 630; break;
                case 17: block = 584; break;
                case 18: block = 440; break;
                case 19: block = 394; break;
                case 20: block = 254; break;
                case 21: block = 208; break;
                default: block = 4844;
              }
              continue;
            case 208:
              handler = 5000;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 222; continue; }
              r1[24] = r36;
              block = 272; continue;
            case 222:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 245:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 254:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 272:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r50 = r48[0];
              r50.controller = r35;
              r51 = r49[0];
              r50 = r49[1];
              r50 = r50[9];
              r50 = Reflect.apply(r51, r34, [r50]);
              r51 = r50.setLocalChatController;
              r50 = r48[0];
              r50 = r50.chatId;
              r50 = Reflect.apply(r51, r34, [r50, r35]);
              r50 = r48[0];
              r50.sending = r33;
              r50 = r48[0];
              r50.stopping = r33;
              r51 = r49[10];
              r50 = r48[0];
              r50 = Reflect.apply(r51, r34, [r50]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: void 0, done: true};
              return r48;
            case 394:
              handler = 5000;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 408; continue; }
              r1[24] = r36;
              block = 458; continue;
            case 408:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 431:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 440:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 458:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r50 = r48[0];
              r50.controller = r35;
              r51 = r49[0];
              r50 = r49[1];
              r50 = r50[9];
              r50 = Reflect.apply(r51, r34, [r50]);
              r51 = r50.setLocalChatController;
              r50 = r48[0];
              r50 = r50.chatId;
              r50 = Reflect.apply(r51, r34, [r50, r35]);
              r50 = r48[0];
              r50.sending = r33;
              r50 = r48[0];
              r50.stopping = r33;
              r51 = r49[10];
              r50 = r48[0];
              r50 = Reflect.apply(r51, r34, [r50]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r49 = r1[12];
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 584:
              handler = 5000;
              if (r3 === r5) { block = 621; continue; }
              if (r3 === r4) { block = 598; continue; }
              r1[24] = r36;
              block = 648; continue;
            case 598:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 621:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 630:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 648:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r50 = r48[0];
              r50.controller = r35;
              r51 = r49[0];
              r50 = r49[1];
              r50 = r50[9];
              r50 = Reflect.apply(r51, r34, [r50]);
              r51 = r50.setLocalChatController;
              r50 = r48[0];
              r50 = r50.chatId;
              r50 = Reflect.apply(r51, r34, [r50, r35]);
              r50 = r48[0];
              r50.sending = r33;
              r50 = r48[0];
              r50.stopping = r33;
              r51 = r49[10];
              r50 = r48[0];
              r50 = Reflect.apply(r51, r34, [r50]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r49 = r1[15];
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 774:
              handler = 5000;
              r58 = r1[22];
              r50 = r1[25];
              r47 = r50;
              r1[24] = r43;
              r57 = r8;
              r49 = H.method(r58, r57);
              if (r49 === r34) { block = 849; continue; }
              r48 = r1[22];
              r48 = Reflect.apply(r49, r48, [r50]);
              r58 = r48;
              r57 = r9;
              r49 = H.verify(r58, r57);
              r49 = r48.done;
              if (r49) { block = 840; continue; }
              r1[26] = r17;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 840:
              handler = 5000;
              r1[11] = r48;
              block = 3572; continue;
            case 849:
              handler = 5000;
              r58 = r1[22];
              r57 = r10;
              r49 = H.method(r58, r57);
              if (r49 === r34) { block = 879; continue; }
              r48 = r1[22];
              r58 = Reflect.apply(r49, r48, []);
              r57 = r11;
              r48 = H.verify(r58, r57);
            case 879:
              handler = 5000;
              r58 = "yield* delegate must have a .throw() method";
              r48 = H.invalid(r58);
            case 889:
              handler = 5000;
              r1[24] = r42;
              if (r3 === r5) { block = 1337; continue; }
              r1[12] = r0;
              r1[10] = r0;
              if (r3 === r4) { block = 924; continue; }
              r1[24] = r43;
              r50 = r0;
              block = 3524; continue;
            case 924:
              handler = 5000;
              r1[10] = r0;
              r1[24] = r43;
              r58 = r1[22];
              r57 = r10;
              r51 = H.method(r58, r57);
              if (r51 === r34) { block = 1170; continue; }
              r49 = r1[22];
              r48 = r1[10];
              r48 = Reflect.apply(r51, r49, [r48]);
              r58 = r48;
              r57 = r11;
              r49 = H.verify(r58, r57);
              r49 = r48.done;
              if (r49) { block = 994; continue; }
              r1[26] = r17;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 994:
              handler = 5000;
              r48 = r48.value;
              r1[15] = r48;
              r1[24] = r46;
              r48 = r1[8];
              H.close(r48, false);
              r52 = r1[17];
              r1[24] = r12;
              r51 = r52[5];
              r49 = r51.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r53 = r52[2];
              r53 = r53.text;
              r48.text = r53;
              r53 = r52[2];
              r53 = r53.thinking;
              r48.thinking = r53;
              r53 = r52[2];
              r53 = r53.status;
              r48.status = r53;
              r53 = r52[2];
              r53 = r53.errorCode;
              r48.errorCode = r53;
              r53 = r52[2];
              r53 = r53.steps;
              r48.steps = r53;
              r53 = r52[2];
              r53 = r53.usage;
              r48.usage = r53;
              r52 = r52[2];
              r52 = r52.timing;
              r48.timing = r52;
              r49 = Reflect.apply(r49, r51, [r48]);
              r1[26] = r6;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 1170:
              handler = 5000;
              r1[24] = r46;
              r48 = r1[8];
              H.close(r48, false);
              r52 = r1[17];
              r1[24] = r41;
              r51 = r52[5];
              r49 = r51.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r53 = r52[2];
              r53 = r53.text;
              r48.text = r53;
              r53 = r52[2];
              r53 = r53.thinking;
              r48.thinking = r53;
              r53 = r52[2];
              r53 = r53.status;
              r48.status = r53;
              r53 = r52[2];
              r53 = r53.errorCode;
              r48.errorCode = r53;
              r53 = r52[2];
              r53 = r53.steps;
              r48.steps = r53;
              r53 = r52[2];
              r53 = r53.usage;
              r48.usage = r53;
              r52 = r52[2];
              r52 = r52.timing;
              r48.timing = r52;
              r49 = Reflect.apply(r49, r51, [r48]);
              r1[26] = r7;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 1337:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 1346:
              handler = 5000;
              r48 = r1[25];
              r47 = r48;
              r1[24] = r46;
              r49 = r1[8];
              H.close(r49, true);
              throw r48;
            case 1366:
              handler = 5000;
              if (r3 === r5) { block = 1403; continue; }
              if (r3 === r4) { block = 1380; continue; }
              r1[24] = r36;
              block = 1430; continue;
            case 1380:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 1403:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 1412:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 1430:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r51 = r48[0];
              r51.controller = r35;
              r52 = r49[0];
              r51 = r49[1];
              r51 = r51[9];
              r51 = Reflect.apply(r52, r34, [r51]);
              r52 = r51.setLocalChatController;
              r51 = r48[0];
              r51 = r51.chatId;
              r51 = Reflect.apply(r52, r34, [r51, r35]);
              r51 = r48[0];
              r51.sending = r33;
              r51 = r48[0];
              r51.stopping = r33;
              r52 = r49[10];
              r51 = r48[0];
              r51 = Reflect.apply(r52, r34, [r51]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r49 = r1[13];
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 1556:
              handler = 5000;
              if (r3 === r5) { block = 1593; continue; }
              if (r3 === r4) { block = 1570; continue; }
              r1[24] = r36;
              block = 1620; continue;
            case 1570:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 1593:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 1602:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 1620:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r51 = r48[0];
              r51.controller = r35;
              r52 = r49[0];
              r51 = r49[1];
              r51 = r51[9];
              r51 = Reflect.apply(r52, r34, [r51]);
              r52 = r51.setLocalChatController;
              r51 = r48[0];
              r51 = r51.chatId;
              r51 = Reflect.apply(r52, r34, [r51, r35]);
              r51 = r48[0];
              r51.sending = r33;
              r51 = r48[0];
              r51.stopping = r33;
              r52 = r49[10];
              r51 = r48[0];
              r51 = Reflect.apply(r52, r34, [r51]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r49 = r1[21];
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 1746:
              handler = 5000;
              r58 = r1[19];
              r51 = r1[25];
              r47 = r51;
              r1[24] = r46;
              r57 = r8;
              r49 = H.method(r58, r57);
              if (r49 === r34) { block = 1821; continue; }
              r48 = r1[19];
              r48 = Reflect.apply(r49, r48, [r51]);
              r58 = r48;
              r57 = r9;
              r49 = H.verify(r58, r57);
              r49 = r48.done;
              if (r49) { block = 1812; continue; }
              r1[26] = r13;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 1812:
              handler = 5000;
              r1[7] = r48;
              block = 2899; continue;
            case 1821:
              handler = 5000;
              r58 = r1[19];
              r57 = r10;
              r49 = H.method(r58, r57);
              if (r49 === r34) { block = 1851; continue; }
              r48 = r1[19];
              r58 = Reflect.apply(r49, r48, []);
              r57 = r11;
              r48 = H.verify(r58, r57);
            case 1851:
              handler = 5000;
              r58 = "yield* delegate must have a .throw() method";
              r48 = H.invalid(r58);
            case 1861:
              handler = 5000;
              r1[24] = r44;
              if (r3 === r5) { block = 2287; continue; }
              r1[13] = r0;
              r1[6] = r0;
              if (r3 === r4) { block = 1896; continue; }
              r1[24] = r46;
              r51 = r0;
              block = 2851; continue;
            case 1896:
              handler = 5000;
              r1[6] = r0;
              r1[24] = r46;
              r58 = r1[19];
              r57 = r10;
              r52 = H.method(r58, r57);
              if (r52 === r34) { block = 2131; continue; }
              r49 = r1[19];
              r48 = r1[6];
              r48 = Reflect.apply(r52, r49, [r48]);
              r58 = r48;
              r57 = r11;
              r49 = H.verify(r58, r57);
              r49 = r48.done;
              if (r49) { block = 1966; continue; }
              r1[26] = r13;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 1966:
              handler = 5000;
              r48 = r48.value;
              r1[21] = r48;
              r53 = r1[17];
              r1[24] = r22;
              r52 = r53[5];
              r49 = r52.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r54 = r53[2];
              r54 = r54.text;
              r48.text = r54;
              r54 = r53[2];
              r54 = r54.thinking;
              r48.thinking = r54;
              r54 = r53[2];
              r54 = r54.status;
              r48.status = r54;
              r54 = r53[2];
              r54 = r54.errorCode;
              r48.errorCode = r54;
              r54 = r53[2];
              r54 = r54.steps;
              r48.steps = r54;
              r54 = r53[2];
              r54 = r54.usage;
              r48.usage = r54;
              r53 = r53[2];
              r53 = r53.timing;
              r48.timing = r53;
              r49 = Reflect.apply(r49, r52, [r48]);
              r1[26] = r12;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 2131:
              handler = 5000;
              r53 = r1[17];
              r1[24] = r13;
              r52 = r53[5];
              r49 = r52.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r54 = r53[2];
              r54 = r54.text;
              r48.text = r54;
              r54 = r53[2];
              r54 = r54.thinking;
              r48.thinking = r54;
              r54 = r53[2];
              r54 = r54.status;
              r48.status = r54;
              r54 = r53[2];
              r54 = r54.errorCode;
              r48.errorCode = r54;
              r54 = r53[2];
              r54 = r54.steps;
              r48.steps = r54;
              r54 = r53[2];
              r54 = r54.usage;
              r48.usage = r54;
              r53 = r53[2];
              r53 = r53.timing;
              r48.timing = r53;
              r49 = Reflect.apply(r49, r52, [r48]);
              r1[26] = r28;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 2287:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 2296:
              handler = 5000;
              if (r3 === r5) { block = 2333; continue; }
              if (r3 === r4) { block = 2310; continue; }
              r1[24] = r36;
              block = 2360; continue;
            case 2310:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 2333:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 2342:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
            case 2360:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r52 = r48[0];
              r52.controller = r35;
              r53 = r49[0];
              r52 = r49[1];
              r52 = r52[9];
              r52 = Reflect.apply(r53, r34, [r52]);
              r53 = r52.setLocalChatController;
              r52 = r48[0];
              r52 = r52.chatId;
              r52 = Reflect.apply(r53, r34, [r52, r35]);
              r52 = r48[0];
              r52.sending = r33;
              r52 = r48[0];
              r52.stopping = r33;
              r53 = r49[10];
              r52 = r48[0];
              r52 = Reflect.apply(r53, r34, [r52]);
              r49 = r49[52];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r49 = r1[14];
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 2486:
              handler = 5000;
              if (r3 === r5) { block = 3926; continue; }
              r1[14] = r0;
              if (r3 === r4) { block = 3770; continue; }
              r48 = r1[17];
              r49 = r1[16];
              r52 = r49[0];
              r49 = r49[1];
              r49 = r49[20];
              r49 = Reflect.apply(r52, r34, [r49]);
              r52 = r49.toolDefinitionsForModel;
              r49 = r48[7];
              r49 = Reflect.apply(r52, r34, [r49]);
              r48[8] = r49;
              r48 = r48[8];
              r48 = r48.length;
              r49 = r48 > r36;
              if (!r49) { block = 2627; continue; }
              r48 = r1[17];
              r52 = r1[16];
              r53 = r52[0];
              r52 = r52[1];
              r52 = r52[26];
              r52 = Reflect.apply(r53, r34, [r52]);
              r53 = r52.isToolUnsupported;
              r52 = r48[1];
              r52 = r52.channel;
              r52 = r52.id;
              r48 = r48[1];
              r48 = r48.model;
              r48 = Reflect.apply(r53, r34, [r52, r48]);
              r49 = !r48;
            case 2627:
              handler = 5000;
              r48 = r1[17];
              r48[9] = r49;
              r1[5] = r36;
              r49 = r48[3];
              r57 = r49.messages;
              r49 = [];
              r56 = r1[5];
              r58 = r49;
              r52 = H.append(r58, r57, r56);
              r1[5] = r52;
              r48[10] = r49;
              r48 = r48[9];
              if (!r48) { block = 2709; continue; }
              r48 = r1[17];
              r49 = r1[16];
              r53 = r49[38];
              r52 = r48[10];
              r49 = r48[6];
              r48 = r48[7];
              r48 = Reflect.apply(r53, r34, [r52, r49, r48]);
            case 2709:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r53 = r49[39];
              r52 = r48[10];
              r49 = r48[6];
              r49 = Reflect.apply(r53, r34, [r52, r49]);
              r48[11] = r36;
              r48[12] = r33;
              r49 = {uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0};
              r48[13] = r49;
              r49 = {ttftMs: 0, decodeMs: 0, outputTokens: 0, steps: 0};
              r48[14] = r49;
              r48[15] = r33;
              r48[16] = r33;
            case 2779:
              handler = 5000;
              r49 = r1[17];
              r49[17] = r35;
              r48 = make37159(r49);
              r49[18] = r48;
            case 2796:
              handler = 5000;
              r48 = r1[17];
              r48 = r48[18];
              r49 = Reflect.apply(r48, r34, []);
              r48 = r15.iterator;
              r48 = r49[r48];
              r48 = Reflect.apply(r48, r49, []);
              r1[19] = r48;
              r58 = r48;
              r57 = r14;
              r49 = H.verify(r58, r57);
              r48 = r48.next;
              r1[20] = r48;
              r1[6] = r34;
              r51 = void 0;
            case 2851:
              handler = 5000;
              r49 = r1[20];
              r48 = r1[19];
              r48 = Reflect.apply(r49, r48, [r51]);
              r58 = r48;
              r57 = r16;
              r49 = H.verify(r58, r57);
              r1[7] = r48;
              r49 = r48.done;
              if (r49) { block = 2899; continue; }
              r1[26] = r13;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 2899:
              handler = 5000;
              r48 = r1[7];
              r48 = r48.value;
              if (!r48) { block = 2796; continue; }
              r48 = r1[17];
              r49 = r48[17];
              if (!r49) { block = 3629; continue; }
              r48 = r48[17];
              r48 = r48.usage;
              if (!r48) { block = 3155; continue; }
              r48 = r1[17];
              r48[15] = r25;
              r49 = r48[17];
              r49 = r49.usage;
              r49 = r49.inputTokens;
              r48[19] = r49;
              r53 = H.globalValue("Math");
              r52 = r53.min;
              r51 = r48[19];
              r49 = r48[17];
              r49 = r49.usage;
              r49 = r49.cachedInputTokens;
              r49 = Reflect.apply(r52, r53, [r51, r49]);
              r48[20] = r49;
              r51 = r48[13];
              r52 = r51.uncachedInputTokens;
              r54 = H.globalValue("Math");
              r53 = r54.max;
              r55 = r48[19];
              r49 = r48[20];
              r49 = r55 - r49;
              r49 = Reflect.apply(r53, r54, [r36, r49]);
              r49 = r52 + r49;
              r51.uncachedInputTokens = r49;
              r51 = r48[13];
              r52 = r51.cacheReadTokens;
              r49 = r48[20];
              r49 = r52 + r49;
              r51.cacheReadTokens = r49;
              r51 = r48[13];
              r52 = r51.outputTokens;
              r49 = r48[17];
              r49 = r49.usage;
              r49 = r49.outputTokens;
              r49 = r52 + r49;
              r51.outputTokens = r49;
              r49 = r48[14];
              r51 = r49.outputTokens;
              r48 = r48[17];
              r48 = r48.usage;
              r48 = r48.outputTokens;
              r48 = r51 + r48;
              r49.outputTokens = r48;
            case 3155:
              handler = 5000;
              r51 = r1[17];
              r48 = r51[15];
              if (!r48) { block = 3189; continue; }
              r49 = r51[2];
              r48 = {};
              r57 = r51[13];
              r58 = r48;
              r51 = H.spread(r58, r57);
              r49.usage = r48;
            case 3189:
              handler = 5000;
              r48 = r1[17];
              r49 = r48[16];
              if (r49) { block = 3214; continue; }
              r48 = r48[14];
              r48 = r48.decodeMs;
              if (!(r48 > r36)) { block = 3241; continue; }
            case 3214:
              handler = 5000;
              r51 = r1[17];
              r49 = r51[2];
              r48 = {};
              r57 = r51[14];
              r58 = r48;
              r51 = H.spread(r58, r57);
              r49.timing = r48;
            case 3241:
              handler = 5000;
              r48 = r1[17];
              r49 = r48[9];
              if (!r49) { block = 3629; continue; }
              r48 = r48[17];
              r48 = r48.toolCalls;
              r48 = r48.length;
              if (r48 === r36) { block = 3629; continue; }
              r48 = r1[17];
              r52 = r48[10];
              r51 = r52.push;
              r49 = {};
              r53 = "assistant";
              H.own(r49, "role", r53);
              H.own(r49, "content", r35);
              r53 = r48[17];
              r55 = r53.toolCalls;
              r54 = r55.map;
              r53 = make37160(r34);
              r53 = Reflect.apply(r54, r55, [r53]);
              H.own(r49, "tool_calls", r53);
              r48 = r48[17];
              r53 = r48.providerRaw;
              r48 = {};
              if (r53) { block = 3359; continue; }
              r53 = r48;
              block = 3382; continue;
            case 3359:
              handler = 5000;
              r54 = r1[17];
              r54 = r54[17];
              r54 = r54.providerRaw;
              H.own(r48, "providerRaw", r54);
              r53 = r48;
            case 3382:
              handler = 5000;
              r48 = r1[17];
              r58 = r49;
              r57 = r53;
              r53 = H.spread(r58, r57);
              r49 = Reflect.apply(r51, r52, [r49]);
              r49 = make37161(r48);
              r48[21] = r49;
              r48 = r48[17];
              r48 = r48.toolCalls;
              r1[9] = r48;
              r49 = r48;
              r48 = H.begin(r49);
              r1[9] = r49;
              r1[8] = r48;
            case 3438:
              handler = 5000;
              r49 = r1[9];
              r48 = r1[8];
              step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
              r1[8] = r48;
              if (r48 === r34) { block = 3590; continue; }
              r48 = r1[17];
              r1[24] = r43;
              r48[22] = r49;
              r48 = r48[21];
              r49 = Reflect.apply(r48, r34, []);
              r48 = r15.iterator;
              r48 = r49[r48];
              r48 = Reflect.apply(r48, r49, []);
              r1[22] = r48;
              r58 = r48;
              r57 = r14;
              r49 = H.verify(r58, r57);
              r48 = r48.next;
              r1[23] = r48;
              r1[10] = r34;
              r50 = void 0;
            case 3524:
              handler = 5000;
              r49 = r1[23];
              r48 = r1[22];
              r48 = Reflect.apply(r49, r48, [r50]);
              r58 = r48;
              r57 = r16;
              r49 = H.verify(r58, r57);
              r1[11] = r48;
              r49 = r48.done;
              if (r49) { block = 3572; continue; }
              r1[26] = r17;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              return r48;
            case 3572:
              handler = 5000;
              r48 = r1[11];
              r48 = r48.value;
              r1[24] = r46;
              block = 3438; continue;
            case 3590:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r50 = r48[11];
              r50 = r50 + r5;
              r48[11] = r50;
              r50 = r48[11];
              r49 = r49[35];
              if (!(r50 >= r49)) { block = 2779; continue; }
              r48[12] = r25;
            case 3629:
              handler = 5000;
              r48 = r1[17];
              r49 = r48[12];
              if (!r49) { block = 3747; continue; }
              r51 = r48[2];
              r52 = r51.text;
              r48 = r48[2];
              r49 = r48.text;
              r48 = r49.trim;
              r48 = Reflect.apply(r48, r49, []);
              r54 = r19;
              if (!r48) { block = 3676; continue; }
              r54 = r18;
            case 3676:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[16];
              r50 = r48[6];
              r53 = Reflect.apply(r50, r34, [r21]);
              r50 = H.globalValue("HermesInternal");
              r50 = r50.concat;
              r50 = Reflect.apply(r50, r19, [r54, r53]);
              r50 = r52 + r50;
              r51.text = r50;
              r51 = r48[5];
              r50 = r51.schedule;
              r50 = Reflect.apply(r50, r51, []);
              r49 = r49[10];
              r48 = r48[0];
              r48 = Reflect.apply(r49, r34, [r48]);
            case 3747:
              handler = 5000;
              r48 = r1[17];
              r48 = r48[2];
              r48.status = r24;
              r1[24] = r5;
              block = 4117; continue;
            case 3770:
              handler = 5000;
              r51 = r1[17];
              r1[24] = r32;
              r50 = r51[5];
              r49 = r50.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r52 = r51[2];
              r52 = r52.text;
              r48.text = r52;
              r52 = r51[2];
              r52 = r52.thinking;
              r48.thinking = r52;
              r52 = r51[2];
              r52 = r52.status;
              r48.status = r52;
              r52 = r51[2];
              r52 = r52.errorCode;
              r48.errorCode = r52;
              r52 = r51[2];
              r52 = r52.steps;
              r48.steps = r52;
              r52 = r51[2];
              r52 = r52.usage;
              r48.usage = r52;
              r51 = r51[2];
              r51 = r51.timing;
              r48.timing = r51;
              r49 = Reflect.apply(r49, r50, [r48]);
              r1[26] = r22;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 3926:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 3935:
              handler = 5000;
              r48 = r1[17];
              r49 = r1[25];
              r47 = r49;
              r1[24] = r5;
              r48[23] = r49;
              r48 = r48[0];
              r49 = r48.stopping;
              r48 = r1[17];
              if (r49) { block = 4030; continue; }
              r49 = r1[16];
              r50 = r48[2];
              r50.status = r23;
              r50 = r48[2];
              r51 = r49[15];
              r49 = r48[23];
              r49 = Reflect.apply(r51, r34, [r49]);
              r50.errorCode = r49;
              r50 = r48[0];
              r49 = r48[2];
              r49 = r49.errorCode;
              r50.errorCode = r49;
              block = 4117; continue;
            case 4030:
              handler = 5000;
              r50 = r48[2];
              r48 = r48[2];
              r49 = r48.text;
              r48 = r49.trim;
              r48 = Reflect.apply(r48, r49, []);
              if (r48) { block = 4084; continue; }
              r48 = r1[17];
              r48 = r48[2];
              r49 = r48.thinking;
              r48 = r49.trim;
              r48 = Reflect.apply(r48, r49, []);
              r49 = r23;
              if (!r48) { block = 4087; continue; }
            case 4084:
              handler = 5000;
              r49 = r24;
            case 4087:
              handler = 5000;
              r48 = r1[17];
              r50.status = r49;
              r49 = r48[2];
              r49.errorCode = r26;
              r48 = r48[2];
              r48.stopped = r25;
            case 4117:
              handler = 5000;
              r51 = r1[17];
              r1[24] = r28;
              r50 = r51[5];
              r49 = r50.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r52 = r51[2];
              r52 = r52.text;
              r48.text = r52;
              r52 = r51[2];
              r52 = r52.thinking;
              r48.thinking = r52;
              r52 = r51[2];
              r52 = r52.status;
              r48.status = r52;
              r52 = r51[2];
              r52 = r52.errorCode;
              r48.errorCode = r52;
              r52 = r51[2];
              r52 = r52.steps;
              r48.steps = r52;
              r52 = r51[2];
              r52 = r52.usage;
              r48.usage = r52;
              r51 = r51[2];
              r51 = r51.timing;
              r48.timing = r51;
              r49 = Reflect.apply(r49, r50, [r48]);
              r1[26] = r27;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4273:
              handler = 5000;
              r48 = r1[17];
              r1[24] = r36;
              r48 = r48[0];
              r48.errorCode = r29;
              block = 4859; continue;
            case 4296:
              handler = 5000;
              r48 = r1[25];
              r47 = r48;
              r1[18] = r48;
              r51 = r1[17];
              r1[24] = r4;
              r50 = r51[5];
              r49 = r50.finish;
              r48 = {text: null, thinking: null, status: null, errorCode: null, steps: null, usage: null, timing: null};
              r52 = r51[2];
              r52 = r52.text;
              r48.text = r52;
              r52 = r51[2];
              r52 = r52.thinking;
              r48.thinking = r52;
              r52 = r51[2];
              r52 = r52.status;
              r48.status = r52;
              r52 = r51[2];
              r52 = r52.errorCode;
              r48.errorCode = r52;
              r52 = r51[2];
              r52 = r52.steps;
              r48.steps = r52;
              r52 = r51[2];
              r52 = r52.usage;
              r48.usage = r52;
              r51 = r51[2];
              r51 = r51.timing;
              r48.timing = r51;
              r49 = Reflect.apply(r49, r50, [r48]);
              r1[26] = r30;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4463:
              handler = 5000;
              if (r3 === r5) { block = 4835; continue; }
              if (r3 === r4) { block = 4816; continue; }
              r1[16] = r31;
              r49 = H.scope(r31);
              r1[17] = r49;
              r48 = r1[0];
              r49[0] = r48;
              r50 = r1[1];
              r49[1] = r50;
              r50 = r1[2];
              r49[2] = r50;
              r51 = r1[3];
              r49[3] = r51;
              r51 = r1[4];
              r49[4] = r51;
              r49[5] = r34;
              r49[6] = r34;
              r49[7] = r34;
              r49[8] = r34;
              r49[9] = r34;
              r49[10] = r34;
              r49[11] = r34;
              r49[12] = r34;
              r49[13] = r34;
              r49[14] = r34;
              r49[15] = r34;
              r49[16] = r34;
              r49[17] = r34;
              r49[18] = r34;
              r49[19] = r34;
              r49[20] = r34;
              r49[21] = r34;
              r49[22] = r34;
              r52 = r31[0];
              r51 = r31[1];
              r51 = r51[25];
              r51 = Reflect.apply(r52, r34, [r51]);
              r53 = r51.createMessageCheckpoint;
              r52 = r50.id;
              r51 = make37157(r49);
              r50 = make37156(r49);
              r50 = Reflect.apply(r53, r34, [r52, r50, r51]);
              r49[5] = r50;
              r51 = r31[0];
              r50 = r31[1];
              r50 = r50[23];
              r50 = Reflect.apply(r51, r34, [r50]);
              r50 = r50.localAgentText;
              r51 = Reflect.apply(r50, r34, []);
              r49[6] = r51;
              r1[24] = r46;
              r50 = r31[37];
              r50 = Reflect.apply(r50, r34, [r51]);
              r50 = r31[7];
              r51 = Reflect.apply(r50, r34, []);
              r50 = r51.isWebSearchEnabled;
              r48 = r48.chatId;
              r48 = Reflect.apply(r50, r51, [r48]);
              if (!r48) { block = 4743; continue; }
              r50 = r31[6];
              r51 = Reflect.apply(r50, r34, []);
              r50 = r51.hasSearchTarget;
              r48 = Reflect.apply(r50, r51, []);
            case 4743:
              handler = 5000;
              r49[7] = r48;
              r49 = r31[0];
              r48 = r31[1];
              r48 = r48[21];
              r48 = Reflect.apply(r49, r34, [r48]);
              r48 = r48.refreshPassiveProfiles;
              r50 = Reflect.apply(r48, r34, []);
              r49 = r50.catch;
              r48 = make37158(r34);
              r49 = Reflect.apply(r49, r50, [r48]);
              r1[26] = r32;
              r2 = r5;
              r1[27] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4816:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 4835:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 4844:
              handler = 5000;
              if (r3 === r5) { block = 4991; continue; }
              if (r3 === r4) { block = 4968; continue; }
              r1[24] = r36;
            case 4859:
              handler = 5000;
              r48 = r1[18];
              r49 = r1[17];
              r50 = r1[16];
              r51 = r49[0];
              r51.controller = r35;
              r52 = r50[0];
              r51 = r50[1];
              r51 = r51[9];
              r51 = Reflect.apply(r52, r34, [r51]);
              r52 = r51.setLocalChatController;
              r51 = r49[0];
              r51 = r51.chatId;
              r51 = Reflect.apply(r52, r34, [r51, r35]);
              r51 = r49[0];
              r51.sending = r33;
              r51 = r49[0];
              r51.stopping = r33;
              r52 = r50[10];
              r51 = r49[0];
              r51 = Reflect.apply(r52, r34, [r51]);
              r50 = r50[52];
              r49 = r49[0];
              r49 = Reflect.apply(r50, r34, [r49]);
              throw r48;
            case 4968:
              handler = 5000;
              r1[24] = r36;
              r2 = r46;
              r1[27] = r46;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 4991:
              handler = 5000;
              r2 = r46;
              r1[27] = r46;
              throw r0;
            case 5000:
              handler = -1;
              r48 = caught;
              r47 = r48;
              r1[25] = r48;
              r48 = r1[24];
              switch (r48) {
                case 0: block = 5130; break;
                case 1: block = 5121; break;
                case 2: block = 5112; break;
                case 3: block = 5103; break;
                case 4: block = 5094; break;
                case 5: block = 5085; break;
                case 6: block = 5076; break;
                case 7: block = 5067; break;
                case 8: block = 5058; break;
                case 9: block = 5049; break;
                case 10: block = 5040; break;
                case 11: block = 5031; break;
                default: block = 5142;
              }
              continue;
            case 5031:
              handler = -1;
              r1[26] = r37;
              block = 179; continue;
            case 5040:
              handler = -1;
              r1[26] = r38;
              block = 179; continue;
            case 5049:
              handler = -1;
              r1[26] = r39;
              block = 179; continue;
            case 5058:
              handler = -1;
              r1[26] = r40;
              block = 179; continue;
            case 5067:
              handler = -1;
              r1[26] = r41;
              block = 179; continue;
            case 5076:
              handler = -1;
              r1[26] = r42;
              block = 179; continue;
            case 5085:
              handler = -1;
              r1[26] = r43;
              block = 179; continue;
            case 5094:
              handler = -1;
              r1[26] = r44;
              block = 179; continue;
            case 5103:
              handler = -1;
              r1[26] = r46;
              block = 179; continue;
            case 5112:
              handler = -1;
              r1[26] = r4;
              block = 179; continue;
            case 5121:
              handler = -1;
              r1[26] = r5;
              block = 179; continue;
            case 5130:
              handler = -1;
              r2 = r46;
              r1[27] = r46;
              r48 = r47;
              throw r48;
            case 5142:
              handler = -1;
              r1[26] = r45;
              block = 179; continue;
            case 5151:
              handler = -1;
              if (r3 === r5) { block = 5183; continue; }
              if (r3 === r4) { block = 5171; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5171:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5183:
              handler = -1;
              throw r0;
            case 5185:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[27] = r0;
              r58 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r58);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33256 · ?anon_0_
  function make33256(env) {
    return H.capture(function fn33256(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1041; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = env.p;
              r15 = globalThis;
              r14 = "::";
              r13 = "";
              r12 = false;
              r11 = 6;
              r10 = 4;
              r9 = 5;
              r8 = "batch:";
              if (r19 === r7) { block = 1007; continue; }
            case 78:
              handler = 959;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 565; continue; }
              if (r5 === r19) { block = 412; continue; }
              if (r4 === r19) { block = 214; continue; }
              if (r7 === r19) { block = 201; continue; }
              if (r10 === r19) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (!(r3 === r4)) { block = 163; continue; }
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 146:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 155:
              handler = 959;
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 169; continue; }
            case 163:
              handler = 959;
              r1[6] = r5;
              block = 205; continue;
            case 169:
              handler = 959;
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 192:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 201:
              handler = 959;
              r1[6] = r5;
            case 205:
              handler = 959;
              r1[6] = r18;
              block = 546; continue;
            case 214:
              handler = 959;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 380; continue; }
              r19 = r1[3];
              r20 = r1[4];
              r1[6] = r4;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[24];
              r20 = Reflect.apply(r21, r17, [r20]);
              r19[5] = r20;
              r20 = r19[1];
              r19 = r20.startsWith;
              r20 = Reflect.apply(r19, r20, [r8]);
              r19 = r1[3];
              r21 = r19[5];
              if (r20) { block = 328; continue; }
              r22 = r21.forgetRun;
              r20 = r19[1];
              r22 = Reflect.apply(r22, r21, [r20]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r22;
              return r20;
            case 328:
              handler = 959;
              r20 = r21.forgetBatch;
              r22 = r19[1];
              r19 = r22.slice;
              r19 = Reflect.apply(r19, r22, [r11]);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 380:
              handler = 959;
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 403:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 412:
              handler = 959;
              r19 = r1[3];
              r20 = r1[4];
              r21 = r1[5];
              r6 = r21;
              r1[6] = r18;
              r19[6] = r21;
              r22 = r20[49];
              r21 = r22.delete;
              r20 = r19[3];
              r20 = Reflect.apply(r21, r22, [r20]);
              r19 = r19[4];
              r19 = r19.controller;
              if (r19) { block = 520; continue; }
              r19 = r1[3];
              r20 = r1[4];
              r21 = r19[4];
              r21.sending = r12;
              r21 = r19[4];
              r21.stopping = r12;
              r22 = r20[10];
              r21 = r19[4];
              r21 = Reflect.apply(r22, r17, [r21]);
              r20 = r20[52];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 520:
              handler = 959;
              r19 = r1[3];
              r20 = r1[4];
              r21 = r20[18];
              r20 = r19[4];
              r19 = r19[6];
              r19 = Reflect.apply(r21, r17, [r20, r19]);
            case 546:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 565:
              handler = 959;
              if (r3 === r5) { block = 950; continue; }
              if (r3 === r4) { block = 931; continue; }
              r1[4] = r16;
              r19 = H.scope(r16);
              r1[3] = r19;
              r22 = r1[0];
              r19[0] = r22;
              r21 = r1[1];
              r19[1] = r21;
              r20 = r1[2];
              r19[2] = r20;
              r19[3] = r17;
              r19[4] = r17;
              r19[5] = r17;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r25 = Reflect.apply(r23, r13, [r22, r14, r21]);
              r19[3] = r25;
              r24 = r16[49];
              r23 = r24.has;
              r23 = Reflect.apply(r23, r24, [r25]);
              if (r23) { block = 912; continue; }
              r24 = r16[0];
              r23 = r16[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r17, [r23]);
              r24 = r23.localChatRuntimes;
              r23 = r24.get;
              r23 = Reflect.apply(r23, r24, [r22]);
              r19[4] = r23;
              if (!r23) { block = 893; continue; }
              r24 = r23.disposed;
              if (r24) { block = 893; continue; }
              r26 = r16[0];
              r24 = r16[1];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r17, [r24]);
              r24 = r24.isLocalChatDeleted;
              r24 = Reflect.apply(r24, r17, [r22]);
              if (r24) { block = 893; continue; }
              r23 = r23.sending;
              if (r23) { block = 863; continue; }
              r24 = r16[49];
              r23 = r24.add;
              r23 = Reflect.apply(r23, r24, [r25]);
              r1[6] = r5;
              r24 = r16[0];
              r23 = r16[1];
              r23 = r23[9];
              r23 = Reflect.apply(r24, r17, [r23]);
              r23 = r23.runLocalChatOperation;
              r24 = r16[2];
              r24 = r24.default;
              r19 = make37162(r19);
              r19 = Reflect.apply(r24, r17, [r19]);
              r23 = Reflect.apply(r23, r17, [r22, r19]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r23;
              return r19;
            case 863:
              handler = 959;
              r19 = r16[51];
              r19 = Reflect.apply(r19, r17, [r22, r21, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 893:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 912:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 931:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 950:
              handler = 959;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 959:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[5] = r19;
              r19 = r1[6];
              if (r18 === r19) { block = 998; continue; }
              if (r5 === r19) { block = 989; continue; }
              r1[7] = r7;
              block = 78; continue;
            case 989:
              handler = -1;
              r1[7] = r5;
              block = 78; continue;
            case 998:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1007:
              handler = -1;
              if (r3 === r5) { block = 1039; continue; }
              if (r3 === r4) { block = 1027; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1027:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1039:
              handler = -1;
              throw r0;
            case 1041:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33257 · ?anon_0_
  function make33257(env) {
    return H.capture(function fn33257(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 438; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 404; continue; }
            case 49:
              handler = 369;
              r2 = r4;
              r1[8] = r4;
              r11 = r1[7];
              if (r10 === r11) { block = 166; continue; }
              if (r5 === r11) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[6] = r10;
              block = 147; continue;
            case 82:
              handler = 369;
              r1[6] = r10;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 105:
              handler = 369;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 114:
              handler = 369;
              r11 = r1[3];
              r12 = r1[4];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r10;
              r12 = r12[18];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r9, [r11, r13]);
            case 147:
              handler = 369;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 166:
              handler = 369;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 341; continue; }
              r1[4] = r8;
              r11 = H.scope(r8);
              r1[3] = r11;
              r12 = r1[0];
              r11[0] = r12;
              r13 = r1[1];
              r11[1] = r13;
              r13 = r1[2];
              r11[2] = r13;
              r13 = r12.sending;
              if (r13) { block = 322; continue; }
              r13 = r12.disposed;
              if (r13) { block = 322; continue; }
              r1[6] = r5;
              r14 = r8[0];
              r13 = r8[1];
              r13 = r13[9];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.runLocalChatOperation;
              r12 = r12.chatId;
              r14 = r8[2];
              r14 = r14.default;
              r11 = make37163(r11);
              r11 = Reflect.apply(r14, r9, [r11]);
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 322:
              handler = 369;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 341:
              handler = 369;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 360:
              handler = 369;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 369:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[5] = r11;
              r11 = r1[6];
              if (r10 === r11) { block = 395; continue; }
              r1[7] = r5;
              block = 49; continue;
            case 395:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 404:
              handler = -1;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 424; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 424:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 436:
              handler = -1;
              throw r0;
            case 438:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33258 · ?anon_0_
  function make33258(env) {
    return H.capture(function fn33258(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 428; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 391; continue; }
              handler = 380;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 165; continue; }
              r5 = 1;
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 137; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r9 = r5[0];
              r8 = r5[1];
              r9.activeLeafId = r8;
              r9 = r5[0];
              r8 = "";
              r9.errorCode = r8;
              r8 = r7[10];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 137:
              handler = 380;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 156:
              handler = 380;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 165:
              handler = 380;
              r5 = 1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r8 = env.p;
              r1[3] = r8;
              r12 = H.scope(null);
              r1[2] = r12;
              r7 = r1[0];
              r12[0] = r7;
              r13 = r1[1];
              r10 = void 0;
              r12[1] = r10;
              r11 = r8[0];
              r8 = r8[1];
              r9 = r8[8];
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.descendantLeaf;
              r9 = Reflect.apply(r9, r10, [r7, r13]);
              r12[1] = r9;
              if (r9) { block = 272; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 272:
              handler = 380;
              r12 = r8[9];
              r12 = Reflect.apply(r11, r10, [r12]);
              r13 = r12.assertLocalChatActive;
              r12 = r7.chatId;
              r12 = Reflect.apply(r13, r10, [r12]);
              r8 = r8[10];
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = r8.setActiveLeaf;
              r7 = r7.chatId;
              r7 = Reflect.apply(r8, r10, [r7, r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 352:
              handler = 380;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 371:
              handler = 380;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 380:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 391:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33259 · ?anon_0_
  function make33259(env) {
    return H.capture(function fn33259(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 430; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 396; continue; }
            case 49:
              handler = 361;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 166; continue; }
              if (r5 === r11) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[5] = r10;
              block = 147; continue;
            case 82:
              handler = 361;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 105:
              handler = 361;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 114:
              handler = 361;
              r11 = r1[2];
              r12 = r1[3];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r10;
              r12 = r12[18];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r9, [r11, r13]);
            case 147:
              handler = 361;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 166:
              handler = 361;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 333; continue; }
              r1[3] = r8;
              r11 = H.scope(r8);
              r1[2] = r11;
              r12 = r1[0];
              r11[0] = r12;
              r13 = r1[1];
              r11[1] = r13;
              r13 = r12.sending;
              if (r13) { block = 314; continue; }
              r13 = r12.disposed;
              if (r13) { block = 314; continue; }
              r1[5] = r5;
              r14 = r8[0];
              r13 = r8[1];
              r13 = r13[9];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.runLocalChatOperation;
              r12 = r12.chatId;
              r14 = r8[2];
              r14 = r14.default;
              r11 = make37164(r11);
              r11 = Reflect.apply(r14, r9, [r11]);
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 314:
              handler = 361;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 333:
              handler = 361;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 352:
              handler = 361;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 361:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[4] = r11;
              r11 = r1[5];
              if (r10 === r11) { block = 387; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 387:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 396:
              handler = -1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33260
  function make33260(env) {
    return H.capture(function fn33260() {
      const get_p = env.p;
      const value = get_p[1];
      const get_listeners = value.listeners;
      const get_delete = get_listeners.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_listeners, [value2]);
      return void 0;
    }, env);
  }

  // F33261
  function make33261(env) {
    return H.capture(function fn33261() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[1];
      return value(value2);
    }, env);
  }

  // F37145
  function make37145(env) {
    return H.capture(function fn37145() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38488(scope));
    }, env);
  }

  // F37146
  function make37146(env) {
    return H.capture(function fn37146() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38489(scope));
    }, env);
  }

  // F37147 · _loop
  function make37147(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38490(scope));
    }, env);
  }

  // F37148
  function make37148(env) {
    return H.capture(function fn37148(arg1) {
      const get_id = arg1.id;
      const value = env[4];
      const get_id2 = value.id;
      return get_id !== get_id2;
    }, env);
  }

  // F37149
  function make37149(env) {
    return H.capture(function fn37149() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38491(scope));
    }, env);
  }

  // F37150
  function make37150(env) {
    return H.capture(function fn37150(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F37151
  function make37151(env) {
    return H.capture(function fn37151(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F37152
  function make37152(env) {
    return H.capture(function fn37152() {
      const get_p = env.p;
      const value = get_p[47];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[3];
      const value5 = env[2];
      const value6 = env[4];
      return value(value2, value3, value4, value5, value6);
    }, env);
  }

  // F37153
  function make37153(env) {
    return H.capture(function fn37153(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r2 = r3.disposed;
            if (r2) { block = 163; continue; }
            r2 = env.p;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[9];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.isLocalChatDeleted;
            r4 = r3.chatId;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 163; continue; }
            r4 = arg1;
            r5 = globalThis;
            r6 = H.globalValue("Error");
            r1 = r4 instanceof r6;
            if (r1) { block = 92; continue; }
            r5 = H.globalValue("String");
            r5 = Reflect.apply(r5, r0, [r4]);
            block = 97; continue;
          case 92:
            r5 = r4.message;
          case 97:
            r6 = r2[14];
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 145; continue; }
            r6 = new RegExp("^http-\\d+$", "");
            r4 = r6.test;
            r6 = Reflect.apply(r4, r6, [r5]);
            r4 = "failed";
            if (!r6) { block = 148; continue; }
          case 145:
            r4 = r5;
          case 148:
            r3.errorCode = r4;
            r2 = r2[10];
            r0 = Reflect.apply(r2, r0, [r3]);
          case 163:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37154 · _loop2
  function make37154(env) {
    return H.capture(function _loop2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38492(scope));
    }, env);
  }

  // F37155 · _loop3
  function make37155(env) {
    return H.capture(function _loop3(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38493(scope));
    }, env);
  }

  // F37156
  function make37156(env) {
    return H.capture(function fn37156() {
      const value = {text: null, thinking: null, status: "streaming", steps: null};
      const value2 = env[2];
      const get_text = value2.text;
      value.text = get_text;
      const get_thinking = value2.thinking;
      value.thinking = get_thinking;
      const get_steps = value2.steps;
      value.steps = get_steps;
      return value;
    }, env);
  }

  // F37157
  function make37157(env) {
    return H.capture(function fn37157() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_isLocalChatDeleted = value4.isLocalChatDeleted;
      const value5 = env[0];
      const get_chatId = value5.chatId;
      const value6 = get_isLocalChatDeleted(get_chatId);
      return !value6;
    }, env);
  }

  // F37158
  function make37158(env) {
    return H.capture(function fn37158() {
      return void 0;
    }, env);
  }

  // F37159 · _loop4
  function make37159(env) {
    return H.capture(function _loop4() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38494(scope));
    }, env);
  }

  // F37160
  function make37160(env) {
    return H.capture(function fn37160(arg1) {
      const value = {id: null, type: "function", function: null};
      const get_id = arg1.id;
      value.id = get_id;
      const value2 = {name: null, arguments: null};
      const get_name = arg1.name;
      value2.name = get_name;
      const get_arguments = arg1.arguments;
      value2.arguments = get_arguments;
      value.function = value2;
      return value;
    }, env);
  }

  // F37161 · _loop5
  function make37161(env) {
    return H.capture(function _loop5() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make38495(scope));
    }, env);
  }

  // F37162
  function make37162(env) {
    return H.capture(function fn37162() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38496(scope));
    }, env);
  }

  // F37163
  function make37163(env) {
    return H.capture(function fn37163() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38497(scope));
    }, env);
  }

  // F37164
  function make37164(env) {
    return H.capture(function fn37164() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make38498(scope));
    }, env);
  }

  // F38488 · ?anon_0_
  function make38488(env) {
    return H.capture(function fn38488() {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1414; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = r17.p;
              r14 = false;
              r13 = null;
              r12 = globalThis;
              r11 = 4;
              r10 = 5;
              r9 = "failed";
              r8 = true;
              if (r19 === r7) { block = 1380; continue; }
            case 71:
              handler = 1332;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 1193; continue; }
              if (r5 === r19) { block = 1139; continue; }
              if (r4 === r19) { block = 1087; continue; }
              if (r7 === r19) { block = 860; continue; }
              if (r11 === r19) { block = 589; continue; }
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 516; continue; }
              r19 = r1[3];
              r20 = r1[4];
              r19[2] = r0;
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[9];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.assertLocalChatActive;
              r21 = r20[0];
              r21 = r21.chatId;
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r20[0];
              r21 = r19[0];
              r22.messages = r21;
              r22 = r20[0];
              r24 = H.globalValue("Map");
              r25 = r19[0];
              r23 = r25.map;
              r21 = make38997(r19);
              r26 = Reflect.apply(r23, r25, [r21]);
              r23 = void 0;
              r27 = r23;
              r21 = Reflect.construct(r24, [r26]);
              r21 = H.isObject(r21) ? r21 : r23;
              r22.attachments = r21;
              r22 = r20[0];
              r19 = r19[1];
              if (!r19) { block = 286; continue; }
              r19 = r1[3];
              r21 = r19[0];
              r20 = r21.some;
              r19 = make38998(r19);
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 343; continue; }
            case 286:
              handler = 1332;
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[0];
              r19 = r19.length;
              r19 = r19 - r5;
              r20 = r20[r19];
              r21 = r20 == r13;
              r19 = void 0;
              if (r21) { block = 325; continue; }
              r19 = r20.id;
            case 325:
              handler = 1332;
              r1[2] = r19;
              if (!(r19 == r13)) { block = 337; continue; }
              r1[2] = r13;
            case 337:
              handler = 1332;
              r21 = r1[2];
              block = 351; continue;
            case 343:
              handler = 1332;
              r19 = r1[3];
              r21 = r19[1];
            case 351:
              handler = 1332;
              r19 = r1[3];
              r20 = r1[4];
              r22.activeLeafId = r21;
              r20 = r20[0];
              r20.loaded = r8;
              r22 = r19[0];
              r21 = r22.find;
              r20 = r19.p;
              r20 = make38999(r20);
              r20 = Reflect.apply(r21, r22, [r20]);
              r19[3] = r20;
              r20 = r19[3];
              r21 = r20 == r13;
              r19 = void 0;
              if (r21) { block = 420; continue; }
              r19 = r20.status;
            case 420:
              handler = 1332;
              if (!(r19 === r9)) { block = 452; continue; }
              r19 = r1[3];
              r20 = r1[4];
              r20 = r20[0];
              r19 = r19[3];
              r19 = r19.errorCode;
              r20.errorCode = r19;
            case 452:
              handler = 1332;
              r1[6] = r18;
              r19 = r1[4];
              r20 = r19[0];
              r20.loadingHistory = r14;
              r20 = r19[0];
              r20.loading = r13;
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 516:
              handler = 1332;
              r1[6] = r18;
              r19 = r1[4];
              r20 = r19[0];
              r20.loadingHistory = r14;
              r20 = r19[0];
              r20.loading = r13;
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 580:
              handler = 1332;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 589:
              handler = 1332;
              if (r3 === r5) { block = 851; continue; }
              if (r3 === r4) { block = 787; continue; }
              r1[0] = r0;
              r19 = r0;
              r21 = H.begin(r19);
              r1[0] = r19;
              r1[1] = r16;
              r20 = r21;
              step = H.next(r20); if (step) { r19 = step.value; } else { r20 = r19 = void 0; };
              r23 = r20;
              r20 = r23 === r16;
              if (r20) { block = 642; continue; }
              r1[1] = r19;
            case 642:
              handler = 1332;
              r21 = r1[3];
              r19 = r1[1];
              r21[0] = r19;
              r1[1] = r16;
              r19 = r23;
              if (r20) { block = 698; continue; }
              r22 = r1[0];
              r21 = r23;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21 === r16;
              r20 = r22;
              r19 = r21;
              if (r22) { block = 698; continue; }
              r1[1] = r23;
              r20 = r22;
              r19 = r21;
            case 698:
              handler = 1332;
              r22 = r1[3];
              r21 = r1[1];
              r22[1] = r21;
              if (r20) { block = 716; continue; }
              H.close(r19, false);
            case 716:
              handler = 1332;
              r19 = r1[3];
              r21 = H.globalValue("Promise");
              r20 = r21.all;
              r23 = r19[0];
              r22 = r23.map;
              r19 = r19.p.p;
              r19 = make38996(r19);
              r19 = Reflect.apply(r22, r23, [r19]);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 787:
              handler = 1332;
              r1[6] = r18;
              r19 = r1[4];
              r20 = r19[0];
              r20.loadingHistory = r14;
              r20 = r19[0];
              r20.loading = r13;
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 851:
              handler = 1332;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 860:
              handler = 1332;
              if (r3 === r5) { block = 1078; continue; }
              if (r3 === r4) { block = 1014; continue; }
              r22 = r1[4];
              r21 = H.globalValue("Promise");
              r20 = r21.all;
              r23 = r22.p;
              r24 = r23[0];
              r19 = r23[1];
              r19 = r19[10];
              r19 = Reflect.apply(r24, r16, [r19]);
              r24 = r19.listMessages;
              r19 = r22[0];
              r19 = r19.chatId;
              r24 = Reflect.apply(r24, r16, [r19]);
              r19 = [];
              r19[0] = r24;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.getActiveLeaf;
              r22 = r22[0];
              r22 = r22.chatId;
              r22 = Reflect.apply(r23, r16, [r22]);
              r19[1] = r22;
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1014:
              handler = 1332;
              r1[6] = r18;
              r19 = r1[4];
              r20 = r19[0];
              r20.loadingHistory = r14;
              r20 = r19[0];
              r20.loading = r13;
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1078:
              handler = 1332;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1087:
              handler = 1332;
              r19 = r1[3];
              r20 = r1[4];
              r22 = r1[5];
              r6 = r22;
              r1[6] = r5;
              r19[4] = r22;
              r21 = r20[0];
              r20 = r20.p;
              r20 = r20[15];
              r20 = Reflect.apply(r20, r16, [r22]);
              r21.loadError = r20;
              r19 = r19[4];
              throw r19;
            case 1139:
              handler = 1332;
              r20 = r1[4];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r18;
              r21 = r20[0];
              r21.loadingHistory = r14;
              r21 = r20[0];
              r21.loading = r13;
              r21 = r20.p;
              r21 = r21[10];
              r20 = r20[0];
              r20 = Reflect.apply(r21, r16, [r20]);
              throw r19;
            case 1193:
              handler = 1332;
              if (r3 === r5) { block = 1323; continue; }
              if (r3 === r4) { block = 1304; continue; }
              r1[4] = r17;
              r19 = H.scope(r17);
              r1[3] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r1[6] = r4;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.recoverInterruptedMessages;
              r19 = r17[0];
              r19 = r19.chatId;
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1304:
              handler = 1332;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1323:
              handler = 1332;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1332:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[5] = r19;
              r19 = r1[6];
              if (r18 === r19) { block = 1371; continue; }
              if (r5 === r19) { block = 1362; continue; }
              r1[7] = r4;
              block = 71; continue;
            case 1362:
              handler = -1;
              r1[7] = r5;
              block = 71; continue;
            case 1371:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1380:
              handler = -1;
              if (r3 === r5) { block = 1412; continue; }
              if (r3 === r4) { block = 1400; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1400:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1412:
              handler = -1;
              throw r0;
            case 1414:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F38489 · ?anon_0_
  function make38489(env) {
    return H.capture(function fn38489() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 599; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 562; continue; }
              handler = 551;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 320; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 551;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r11 = r7[0];
              r10 = r11.find;
              r8 = void 0;
              r9 = make39000(r8);
              r9 = Reflect.apply(r10, r11, [r9]);
              r7[1] = r9;
              r7 = r7[1];
              r9 = null;
              r10 = r7 == r9;
              r9 = void 0;
              if (r10) { block = 188; continue; }
              r9 = r7.status;
            case 188:
              handler = 551;
              r7 = "rejected";
              if (r9 === r7) { block = 277; continue; }
              r7 = r1[1];
              r9 = r7.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[9];
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r9.assertLocalChatActive;
              r9 = r7[0];
              r9 = r9.chatId;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[1];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 277:
              handler = 551;
              r5 = r1[0];
              r5 = r5[1];
              r5 = r5.reason;
              throw r5;
            case 292:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 320:
              handler = 551;
              r5 = 1;
              if (r3 === r5) { block = 542; continue; }
              if (r3 === r4) { block = 523; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.allSettled;
              r10 = r7.p;
              r12 = r10[12];
              r7 = r7[0];
              r12 = Reflect.apply(r12, r11, [r7]);
              r7 = [];
              r7[0] = r12;
              r12 = r10[4];
              r13 = Reflect.apply(r12, r11, []);
              r12 = r13.ensureLocalAgentConfigLoaded;
              r12 = Reflect.apply(r12, r13, []);
              r7[1] = r12;
              r12 = r10[5];
              r13 = Reflect.apply(r12, r11, []);
              r12 = r13.ensureLocalChatSelectionLoaded;
              r12 = Reflect.apply(r12, r13, []);
              r7[2] = r12;
              r12 = r10[6];
              r13 = Reflect.apply(r12, r11, []);
              r12 = r13.ensureSearchConfigLoaded;
              r12 = Reflect.apply(r12, r13, []);
              r7[3] = r12;
              r10 = r10[7];
              r11 = Reflect.apply(r10, r11, []);
              r10 = r11.ensureWebSearchPrefsLoaded;
              r10 = Reflect.apply(r10, r11, []);
              r7[4] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 523:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 542:
              handler = 551;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 551:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 562:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 597; continue; }
              if (r3 === r4) { block = 585; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 585:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 597:
              handler = -1;
              throw r0;
            case 599:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38490 · _loop
  function make38490(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 595; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 558; continue; }
              handler = 547;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r13 = 0;
              if (r13 === r5) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r9 = r1[1];
              r5 = r1[2];
              r9[2] = r0;
              r8 = r5[6];
              r7 = r8.push;
              r5 = {role: "user", content: null};
              r9 = r9[2];
              r5.content = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              block = 335; continue;
            case 116:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 144:
              handler = 547;
              r5 = 1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 519; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(r8);
              r1[1] = r7;
              r11 = void 0;
              r7[0] = r11;
              r7[1] = r11;
              r7[2] = r11;
              r12 = r8[4];
              r10 = r12.get;
              r9 = r8[9];
              r9 = r9.id;
              r10 = Reflect.apply(r10, r12, [r9]);
              r1[0] = r10;
              r9 = null;
              if (!(r10 == r9)) { block = 234; continue; }
              r10 = [];
              r1[0] = r10;
            case 234:
              handler = 547;
              r10 = r1[0];
              r7[0] = r10;
              r12 = r8[9];
              r14 = r12.role;
              r12 = "user";
              if (!(r14 === r12)) { block = 268; continue; }
              r12 = r10.length;
              if (r12 > r13) { block = 354; continue; }
            case 268:
              handler = 547;
              r12 = r8[9];
              r13 = r12.text;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              if (!r12) { block = 335; continue; }
              r14 = r8[6];
              r13 = r14.push;
              r12 = {role: null, content: null};
              r15 = r8[9];
              r15 = r15.role;
              r12.role = r15;
              r15 = r8[9];
              r15 = r15.text;
              r12.content = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
            case 335:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 354:
              handler = 547;
              r12 = r8[2];
              r13 = r12 == r9;
              r14 = void 0;
              if (r13) { block = 377; continue; }
              r13 = r12.message;
              r14 = r13.id;
            case 377:
              handler = 547;
              r13 = r8[9];
              r13 = r13.id;
              r9 = null;
              if (!(r14 === r13)) { block = 436; continue; }
              r13 = globalThis;
              r14 = H.globalValue("Map");
              r15 = r12.attachments;
              r13 = r15.map;
              r12 = make39001(r7);
              r18 = Reflect.apply(r13, r15, [r12]);
              r13 = void 0;
              r19 = r13;
              r12 = Reflect.construct(r14, [r18]);
              r9 = H.isObject(r12) ? r12 : r13;
            case 436:
              handler = 547;
              r7[1] = r9;
              r9 = r8.p;
              r12 = r9[0];
              r9 = r9[1];
              r9 = r9[16];
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r9.buildUserContentParts;
              r8 = r8[9];
              r8 = r8.text;
              r7 = make39002(r7);
              r7 = Reflect.apply(r7, r11, []);
              r7 = Reflect.apply(r9, r11, [r8, r10, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 519:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 538:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 547:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 558:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 593; continue; }
              if (r3 === r4) { block = 581; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 581:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 593:
              handler = -1;
              throw r0;
            case 595:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38491 · ?anon_0_
  function make38491(env) {
    return H.capture(function fn38491() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 504; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 467; continue; }
              handler = 456;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 307; continue; }
              r5 = 1;
              if (r5 === r7) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r8 = r1[1];
              r7 = true;
              r8[3] = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 103:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 122:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 131:
              handler = 456;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r14 = r8.p;
              r10 = r14[0];
              r9 = r14[1];
              r9 = r9[9];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r10 = r9.assertLocalChatActive;
              r9 = r8[0];
              r9 = r9.chatId;
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r14[25];
              r11 = r8[0];
              r10 = r8[1];
              r9 = r10.trim;
              r18 = Reflect.apply(r9, r10, []);
              r17 = r7[1];
              r14 = r14[22];
              r8 = r8[0];
              r16 = Reflect.apply(r14, r13, [r8]);
              r15 = r7[0];
              r20 = void 0;
              r19 = r11;
              r7 = Reflect.apply(r12, r20, [r19, r18, r17, r16, r15]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 279:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 298:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 307:
              handler = 456;
              r5 = 1;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 428; continue; }
              r7 = env.p;
              r1[1] = r7;
              r11 = H.scope(null);
              r1[0] = r11;
              r9 = void 0;
              r11[0] = r9;
              r11[1] = r9;
              r8 = r7.p;
              r12 = r8[21];
              r10 = r7[0];
              r10 = Reflect.apply(r12, r9, [r10]);
              r11[0] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.prepareAttachments;
              r7 = r7[2];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 428:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 447:
              handler = 456;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 456:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 467:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 490; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 490:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 502:
              handler = -1;
              throw r0;
            case 504:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38492 · _loop2
  function make38492(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r9 = env.p;
              r13 = r9.p;
              r5 = H.scope(r13);
              r8 = r1[0];
              r5[0] = r8;
              r11 = r9[1];
              r10 = r11.has;
              r7 = r8.ownerChatId;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (r7) { block = 127; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: 1, done: true};
              return r7;
            case 127:
              handler = 373;
              r18 = r9[4];
              r17 = r18.restoreBatch;
              r16 = r8.batchId;
              r21 = r8.taskIds;
              r20 = r8.offline;
              r12 = r13[0];
              r7 = r13[1];
              r10 = r7[23];
              r11 = void 0;
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.localAgentText;
              r19 = Reflect.apply(r10, r11, []);
              r23 = r18;
              r22 = r16;
              r10 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
              r16 = r8.batchId;
              r10 = globalThis;
              r14 = H.globalValue("HermesInternal");
              r15 = r14.concat;
              r14 = "batch:";
              r18 = Reflect.apply(r15, r14, [r16]);
              r5[1] = r18;
              r14 = r13[49];
              r13 = r14.has;
              r17 = r8.ownerChatId;
              r10 = H.globalValue("HermesInternal");
              r16 = r10.concat;
              r15 = "::";
              r10 = "";
              r10 = Reflect.apply(r16, r10, [r17, r15, r18]);
              r10 = Reflect.apply(r13, r14, [r10]);
              if (r10) { block = 326; continue; }
              r10 = r9[4];
              r9 = r10.onBatchSettled;
              r8 = r8.batchId;
              r7 = r7[23];
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.localAgentText;
              r7 = Reflect.apply(r7, r11, []);
              r5 = make39003(r5);
              r5 = Reflect.apply(r9, r10, [r8, r5, r7]);
            case 326:
              handler = 373;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38493 · _loop3
  function make38493(env) {
    return H.capture(function _loop3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 386; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 349; continue; }
              handler = 338;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r8 = env.p;
              r10 = r8.p;
              r5 = H.scope(r10);
              r7 = r1[0];
              r5[0] = r7;
              r12 = r8[1];
              r11 = r12.has;
              r9 = r7.ownerChatId;
              r9 = Reflect.apply(r11, r12, [r9]);
              if (r9) { block = 127; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r9 = {value: 1, done: true};
              return r9;
            case 127:
              handler = 338;
              r11 = r7.batchId;
              r9 = typeof r11 === "string";
              if (!(typeof r11 === "string")) { block = 163; continue; }
              r11 = r7.batchId;
              r12 = r11.length;
              r11 = 0;
              r9 = r12 > r11;
            case 163:
              handler = 338;
              r13 = r8[4];
              r12 = r13.resumeRun;
              r15 = r10[0];
              r11 = r10[1];
              r11 = r11[23];
              r14 = void 0;
              r11 = Reflect.apply(r15, r14, [r11]);
              r11 = r11.localAgentText;
              r11 = Reflect.apply(r11, r14, []);
              r11 = Reflect.apply(r12, r13, [r7, r11]);
              r11 = r7.settled;
              if (!r11) { block = 251; continue; }
              if (r9) { block = 251; continue; }
              r13 = r10[53];
              r12 = r7.ownerChatId;
              r11 = r7.taskId;
              r10 = r7.settled;
              r10 = Reflect.apply(r13, r14, [r12, r11, r10]);
              block = 291; continue;
            case 251:
              handler = 338;
              if (r9) { block = 291; continue; }
              r9 = r8[4];
              r8 = r9.createDeviceBridge;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.onTaskSettled;
              r7 = r7.taskId;
              r5 = make39004(r5);
              r5 = Reflect.apply(r8, r9, [r7, r5]);
            case 291:
              handler = 338;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 310:
              handler = 338;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 329:
              handler = 338;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 338:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 349:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 372; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 372:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 384:
              handler = -1;
              throw r0;
            case 386:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F38494 · _loop4
  function make38494(env) {
    return H.capture(function _loop4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1208; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = env.p;
              r15 = false;
              r14 = globalThis;
              r13 = r16.p;
              r12 = "tool-unsupported-";
              r11 = "localAgentChat.step.toolsCall";
              r10 = "localAgentChat.step.toolsUnsupportedDetail";
              r9 = null;
              r8 = true;
              if (r19 === r7) { block = 1174; continue; }
            case 75:
              handler = 1139;
              r2 = r4;
              r1[7] = r4;
              r19 = r1[6];
              if (r18 === r19) { block = 749; continue; }
              if (r5 === r19) { block = 322; continue; }
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 290; continue; }
              r19 = r1[2];
              r20 = r1[3];
              r20[17] = r0;
              r20 = r19[2];
              if (!r20) { block = 243; continue; }
              r20 = r19[3];
              r19 = r19[2];
              if (!(r20 >= r19)) { block = 243; continue; }
              r19 = r1[3];
              r20 = r19[16];
              if (r20) { block = 203; continue; }
              r20 = r1[2];
              r21 = r19[14];
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r24 = r20[2];
              r20 = r20[1];
              r20 = r24 - r20;
              r20 = Reflect.apply(r22, r23, [r18, r20]);
              r21.ttftMs = r20;
              r19[16] = r8;
            case 203:
              handler = 1139;
              r19 = r1[2];
              r20 = r1[3];
              r20 = r20[14];
              r21 = r20.decodeMs;
              r22 = r19[3];
              r19 = r19[2];
              r19 = r22 - r19;
              r19 = r21 + r19;
              r20.decodeMs = r19;
            case 243:
              handler = 1139;
              r19 = r1[3];
              r20 = r19[14];
              r19 = r20.steps;
              r19 = r19 + r5;
              r20.steps = r19;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: 1, done: true};
              return r19;
            case 290:
              handler = 1139;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 313:
              handler = 1139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 322:
              handler = 1139;
              r21 = r1[2];
              r19 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r18;
              r21[5] = r20;
              r20 = r19[9];
              if (!r20) { block = 359; continue; }
              r21 = r21[0];
              r20 = !r21;
            case 359:
              handler = 1139;
              if (!r20) { block = 421; continue; }
              r21 = r19.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[26];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.isToolUnsupported;
              r21 = r19[1];
              r21 = r21.channel;
              r21 = r21.id;
              r19 = r19[1];
              r19 = r19.model;
              r19 = Reflect.apply(r22, r17, [r21, r19]);
              r20 = !r19;
            case 421:
              handler = 1139;
              if (!r20) { block = 463; continue; }
              r19 = r1[2];
              r21 = r1[3];
              r23 = r21.p;
              r22 = r23[17];
              r21 = r19[5];
              r23 = r23[15];
              r19 = r19[5];
              r19 = Reflect.apply(r23, r17, [r19]);
              r20 = Reflect.apply(r22, r17, [r21, r19]);
            case 463:
              handler = 1139;
              r19 = r1[2];
              r19[4] = r20;
              r20 = r19[4];
              if (r20) { block = 484; continue; }
              r19 = r19[5];
              throw r19;
            case 484:
              handler = 1139;
              r19 = r1[3];
              r20 = r19.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[26];
              r20 = Reflect.apply(r21, r17, [r20]);
              r22 = r20.markToolUnsupported;
              r20 = r19[1];
              r20 = r20.channel;
              r21 = r20.id;
              r20 = r19[1];
              r20 = r20.model;
              r20 = Reflect.apply(r22, r17, [r21, r20]);
              r19[9] = r15;
              r21 = r19[2];
              r1[0] = r18;
              r19 = r21.steps;
              r1[1] = r19;
              if (!(r19 == r9)) { block = 578; continue; }
              r19 = [];
              r1[1] = r19;
            case 578:
              handler = 1139;
              r19 = r1[3];
              r26 = r1[1];
              r20 = [];
              r25 = r1[0];
              r27 = r20;
              r22 = H.append(r27, r26, r25);
              r1[0] = r22;
              r23 = {id: null, name: "tools", label: null, status: "done", detail: null};
              r24 = H.globalValue("Date");
              r22 = r24.now;
              r24 = Reflect.apply(r22, r24, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r12, [r24]);
              r23.id = r22;
              r22 = r19[6];
              r24 = Reflect.apply(r22, r17, [r11]);
              r23.label = r24;
              r22 = Reflect.apply(r22, r17, [r10]);
              r23.detail = r22;
              r22 = r1[0];
              H.own(r20, r22, r23, true);
              r22 = r1[0];
              r22 = r22 + r5;
              r1[0] = r22;
              r21.steps = r20;
              r21 = r19[5];
              r20 = r21.schedule;
              r20 = Reflect.apply(r20, r21, []);
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 749:
              handler = 1139;
              if (r3 === r5) { block = 1130; continue; }
              if (r3 === r4) { block = 1111; continue; }
              r1[3] = r16;
              r21 = H.scope(r16);
              r1[2] = r21;
              r21[1] = r17;
              r21[2] = r17;
              r21[3] = r17;
              r21[4] = r17;
              r21[0] = r15;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r21[1] = r19;
              r21[2] = r18;
              r21[3] = r18;
              r1[5] = r5;
              r20 = r13[0];
              r19 = r13[1];
              r19 = r19[27];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.streamChatCompletion;
              r19 = {baseUrl: null, apiKey: null, model: null, messages: null, sessionId: null, protocol: null, maxTokens: null, signal: null};
              r22 = r16[1];
              r22 = r22.channel;
              r22 = r22.baseUrl;
              r19.baseUrl = r22;
              r22 = r16[1];
              r22 = r22.channel;
              r22 = r22.apiKey;
              r19.apiKey = r22;
              r22 = r16[1];
              r22 = r22.model;
              r19.model = r22;
              r22 = r16[10];
              r19.messages = r22;
              r22 = r16[0];
              r22 = r22.chatId;
              r19.sessionId = r22;
              r22 = r16[1];
              r22 = r22.channel;
              r22 = r22.protocol;
              r19.protocol = r22;
              r22 = r16[3];
              r22 = r22.outputTokens;
              r19.maxTokens = r22;
              r22 = r16[4];
              r22 = r22.signal;
              r19.signal = r22;
              r22 = r16[1];
              r22 = r22.reasoningEffort;
              if (r22) { block = 993; continue; }
              r22 = {};
              block = 1016; continue;
            case 993:
              handler = 1139;
              r23 = {reasoningEffort: null};
              r24 = r16[1];
              r24 = r24.reasoningEffort;
              r23.reasoningEffort = r24;
              r22 = r23;
            case 1016:
              handler = 1139;
              r27 = r19;
              r26 = r22;
              r22 = H.spread(r27, r26);
              r22 = r16[9];
              if (r22) { block = 1037; continue; }
              r22 = {};
              block = 1058; continue;
            case 1037:
              handler = 1139;
              r23 = {tools: null, toolChoice: "auto"};
              r24 = r16[8];
              r23.tools = r24;
              r22 = r23;
            case 1058:
              handler = 1139;
              r27 = r19;
              r26 = r22;
              r22 = H.spread(r27, r26);
              r21 = make39005(r21);
              H.own(r19, "onDelta", r21);
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1111:
              handler = 1139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1130:
              handler = 1139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1139:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[4] = r19;
              r19 = r1[5];
              if (r18 === r19) { block = 1165; continue; }
              r1[6] = r5;
              block = 75; continue;
            case 1165:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1174:
              handler = -1;
              if (r3 === r5) { block = 1206; continue; }
              if (r3 === r4) { block = 1194; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1194:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1206:
              handler = -1;
              throw r0;
            case 1208:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38495 · _loop5
  function make38495(env) {
    return H.capture(function _loop5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1401; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = "done";
              r15 = "failed";
              r14 = "localAgentChat.step.badArguments";
              r13 = "localAgentChat.step.unknownTool";
              r12 = null;
              r11 = env.p;
              r10 = r11.p;
              r9 = globalThis;
              r8 = "localAgentChat.step.attachmentSaveFailed";
              if (r19 === r7) { block = 1367; continue; }
            case 77:
              handler = 1332;
              r2 = r4;
              r1[10] = r4;
              r19 = r1[9];
              if (r18 === r19) { block = 660; continue; }
              if (r5 === r19) { block = 550; continue; }
              if (r4 === r19) { block = 460; continue; }
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
              r20 = r1[5];
              r20[3] = r0;
              r19 = r20[3];
              if (r19) { block = 202; continue; }
              r19 = r1[6];
              r21 = r20[1];
              r21.status = r15;
              r21 = r20[1];
              r20 = r19[6];
              r20 = Reflect.apply(r20, r17, [r8]);
              r21.detail = r20;
              r21 = r19[5];
              r20 = r21.schedule;
              r20 = Reflect.apply(r20, r21, []);
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 202:
              handler = 1332;
              r19 = r1[5];
              r23 = r1[6];
              r22 = r23[10];
              r21 = r22.push;
              r20 = {role: "tool", tool_call_id: null, content: null};
              r23 = r23[22];
              r23 = r23.id;
              r20.tool_call_id = r23;
              r19 = r19[2];
              r19 = r19.content;
              r1[3] = r19;
              if (!(r19 == r12)) { block = 333; continue; }
              r25 = r1[5];
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r19 = {ok: null, summary: null, errorCode: null};
              r26 = r25[2];
              r26 = r26.ok;
              r19.ok = r26;
              r26 = r25[2];
              r26 = r26.summary;
              r19.summary = r26;
              r25 = r25[2];
              r25 = r25.errorCode;
              r19.errorCode = r25;
              r19 = Reflect.apply(r23, r24, [r19]);
              r1[3] = r19;
            case 333:
              handler = 1332;
              r19 = r1[5];
              r23 = r1[3];
              r20.content = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              r20 = r19[0];
              r21 = r20 == r12;
              r19 = void 0;
              if (r21) { block = 369; continue; }
              r19 = r20.async;
            case 369:
              handler = 1332;
              if (!r19) { block = 413; continue; }
              r19 = r1[5];
              r20 = r1[6];
              r21 = r20.p;
              r21 = r21[45];
              r20 = r20[0];
              r20 = r20.chatId;
              r19 = r19[2];
              r19 = r19.data;
              r19 = Reflect.apply(r21, r17, [r20, r19]);
            case 413:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 432:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 451:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 460:
              handler = 1332;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 518; continue; }
              r20 = r1[4];
              r19 = r1[5];
              r21 = r1[6];
              r29 = r20;
              r28 = r0;
              r22 = H.spread(r29, r28);
              r21 = r21[22];
              r21 = r21.id;
              H.own(r20, "toolCallId", r21);
              r19[2] = r20;
              r1[7] = r18;
              block = 1044; continue;
            case 518:
              handler = 1332;
              r1[7] = r18;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 541:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 550:
              handler = 1332;
              r19 = r1[5];
              r21 = r1[6];
              r20 = r1[8];
              r6 = r20;
              r1[7] = r18;
              r19[4] = r20;
              r20 = {toolCallId: null, ok: false, summary: null, errorCode: "tool-error"};
              r21 = r21[22];
              r21 = r21.id;
              r20.toolCallId = r21;
              r21 = r19[4];
              r19 = H.globalValue("Error");
              r21 = r21 instanceof r19;
              r19 = r1[5];
              if (r21) { block = 634; continue; }
              r22 = H.globalValue("String");
              r21 = r19[4];
              r21 = Reflect.apply(r22, r17, [r21]);
              block = 643; continue;
            case 634:
              handler = 1332;
              r19 = r19[4];
              r21 = r19.message;
            case 643:
              handler = 1332;
              r19 = r1[5];
              r20.summary = r21;
              r19[2] = r20;
              block = 1044; continue;
            case 660:
              handler = 1332;
              if (r3 === r5) { block = 1323; continue; }
              if (r3 === r4) { block = 1304; continue; }
              r1[6] = r11;
              r23 = H.scope(r11);
              r1[5] = r23;
              r23[0] = r17;
              r23[1] = r17;
              r23[2] = r17;
              r23[3] = r17;
              r20 = r10[0];
              r19 = r10[1];
              r19 = r19[20];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.getTool;
              r19 = r11[22];
              r19 = r19.name;
              r22 = Reflect.apply(r20, r17, [r19]);
              r23[0] = r22;
              r20 = r10[41];
              r19 = r11[22];
              r19 = r19.arguments;
              r21 = Reflect.apply(r20, r17, [r19]);
              r25 = {id: null, name: null, label: null, status: "running"};
              r19 = r11[22];
              r19 = r19.id;
              r25.id = r19;
              r19 = r11[22];
              r19 = r19.name;
              r25.name = r19;
              r24 = r10[40];
              r19 = r11[22];
              r20 = r19.name;
              r1[0] = r21;
              if (!(r21 == r12)) { block = 828; continue; }
              r19 = {};
              r1[0] = r19;
            case 828:
              handler = 1332;
              r19 = r1[0];
              r19 = Reflect.apply(r24, r17, [r20, r19]);
              r25.label = r19;
              r23[1] = r25;
              r20 = r11[2];
              r1[1] = r18;
              r19 = r11[2];
              r19 = r19.steps;
              r1[2] = r19;
              if (!(r19 == r12)) { block = 880; continue; }
              r19 = [];
              r1[2] = r19;
            case 880:
              handler = 1332;
              r28 = r1[2];
              r19 = [];
              r27 = r1[1];
              r29 = r19;
              r24 = H.append(r29, r28, r27);
              r1[1] = r24;
              H.own(r19, r24, r25, true);
              r24 = r1[1];
              r24 = r24 + r5;
              r1[1] = r24;
              r20.steps = r19;
              r20 = r11[5];
              r19 = r20.schedule;
              r19 = Reflect.apply(r19, r20, []);
              r20 = r10[10];
              r19 = r11[0];
              r19 = Reflect.apply(r20, r17, [r19]);
              if (r22) { block = 998; continue; }
              r19 = {toolCallId: null, ok: false, summary: null, errorCode: "unknown-tool"};
              r20 = r11[22];
              r20 = r20.id;
              r19.toolCallId = r20;
              r20 = r11[6];
              r20 = Reflect.apply(r20, r17, [r13]);
              r19.summary = r20;
              r23[2] = r19;
              block = 1044; continue;
            case 998:
              handler = 1332;
              if (r21) { block = 1209; continue; }
              r19 = {toolCallId: null, ok: false, summary: null, errorCode: "bad-arguments"};
              r20 = r11[22];
              r20 = r20.id;
              r19.toolCallId = r20;
              r20 = r11[6];
              r20 = Reflect.apply(r20, r17, [r14]);
              r19.summary = r20;
              r23[2] = r19;
            case 1044:
              handler = 1332;
              r19 = r1[5];
              r24 = r19[1];
              r19 = r19[2];
              r19 = r19.ok;
              r20 = r15;
              if (!r19) { block = 1070; continue; }
              r20 = r16;
            case 1070:
              handler = 1332;
              r19 = r1[5];
              r24.status = r20;
              r25 = r19[1];
              r19 = r19[2];
              r24 = r19.summary;
              if (r24) { block = 1109; continue; }
              r19 = r1[5];
              r19 = r19[1];
              r24 = r19.detail;
            case 1109:
              handler = 1332;
              r19 = r1[5];
              r20 = r1[6];
              r25.detail = r24;
              r25 = r20[5];
              r24 = r25.schedule;
              r24 = Reflect.apply(r24, r25, []);
              r24 = r20.p;
              r26 = r24[10];
              r25 = r20[0];
              r25 = Reflect.apply(r26, r17, [r25]);
              r25 = r24[43];
              r24 = r20[0];
              r20 = r20[2];
              r20 = r20.id;
              r19 = r19[2];
              r20 = Reflect.apply(r25, r17, [r24, r20, r19]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1209:
              handler = 1332;
              r1[7] = r5;
              r19 = {};
              r1[4] = r19;
              r20 = r22.execute;
              r19 = {chatId: null, signal: null, onProgress: null};
              r24 = r11[0];
              r24 = r24.chatId;
              r19.chatId = r24;
              r24 = r11[4];
              r24 = r24.signal;
              r19.signal = r24;
              r23 = make39006(r23);
              r19.onProgress = r23;
              r20 = Reflect.apply(r20, r22, [r21, r19]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1304:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1323:
              handler = 1332;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1332:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[8] = r19;
              r19 = r1[7];
              if (r18 === r19) { block = 1358; continue; }
              r1[9] = r5;
              block = 77; continue;
            case 1358:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1367:
              handler = -1;
              if (r3 === r5) { block = 1399; continue; }
              if (r3 === r4) { block = 1387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1399:
              handler = -1;
              throw r0;
            case 1401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38496 · ?anon_0_
  function make38496(env) {
    return H.capture(function fn38496() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 881; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 844; continue; }
              handler = 833;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r10 = 0;
              if (r10 === r7) { block = 711; continue; }
              r5 = 1;
              if (r5 === r7) { block = 512; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 833;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 484; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[1] = r0;
              r9 = r7.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[23];
              r12 = void 0;
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = r9.localAgentText;
              r9 = Reflect.apply(r9, r12, []);
              r8[2] = r9;
              r13 = r8[2];
              r11 = {taskId: null, state: null, summary: null};
              r8 = r7[1];
              r11.taskId = r8;
              r7 = r7[2];
              r8 = r7.state;
              r11.state = r8;
              r8 = r7.summary;
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 262; continue; }
              r7 = r1[2];
              r8 = r7[2];
              r7 = "localAgentChat.common.noSummary";
              r7 = Reflect.apply(r8, r12, [r7]);
              r1[0] = r7;
            case 262:
              handler = 833;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r1[0];
              r11.summary = r9;
              r9 = "localAgentChat.prompt.taskSettled";
              r9 = Reflect.apply(r13, r12, [r9, r11]);
              r7[3] = r9;
              r9 = {};
              r17 = r7[1];
              r18 = r9;
              r11 = H.spread(r18, r17);
              r1[1] = r10;
              r10 = r7[1];
              r17 = r10.messages;
              r10 = [];
              r16 = r1[1];
              r18 = r10;
              r13 = H.append(r18, r17, r16);
              r1[1] = r13;
              r11 = {role: "system", content: null};
              r14 = r7[3];
              r11.content = r14;
              H.own(r10, r13, r11, true);
              r11 = r1[1];
              r11 = r11 + r5;
              r1[1] = r11;
              H.own(r9, "messages", r10);
              r7[4] = r9;
              r10 = r8[4];
              r9 = true;
              r10.sending = r9;
              r10 = r8[4];
              r9 = "";
              r10.errorCode = r9;
              r9 = r8.p;
              r11 = r9[10];
              r10 = r8[4];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r9[33];
              r18 = r8[4];
              r17 = r7[0];
              r8 = r8[4];
              r16 = r8.activeLeafId;
              r15 = r7[4];
              r19 = void 0;
              r8 = Reflect.apply(r11, r19, [r18, r17, r16, r15]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 484:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 503:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 512:
              handler = 833;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 683; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r12 = r7.p;
              r10 = r12[0];
              r9 = r12[1];
              r9 = r9[9];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.assertLocalChatActive;
              r9 = r7[0];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r12[21];
              r9 = r7[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r8[0] = r9;
              r10 = r12[23];
              r9 = r7[4];
              r8 = r8[0];
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[18];
              r12 = Reflect.apply(r13, r11, [r12]);
              r13 = r12.traceActivePath;
              r12 = r7[4];
              r12 = r12.messages;
              r7 = r7[4];
              r7 = r7.activeLeafId;
              r7 = Reflect.apply(r13, r11, [r12, r7]);
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 683:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 702:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 711:
              handler = 833;
              r5 = 1;
              if (r3 === r5) { block = 824; continue; }
              if (r3 === r4) { block = 805; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r8[3] = r9;
              r8[4] = r9;
              r8 = r7.p;
              r8 = r8[12];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 805:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 824:
              handler = 833;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 833:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 844:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 879; continue; }
              if (r3 === r4) { block = 867; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 867:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 879:
              handler = -1;
              throw r0;
            case 881:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38497 · ?anon_0_
  function make38497(env) {
    return H.capture(function fn38497() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 612; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 575; continue; }
              handler = 564;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 449; continue; }
              r5 = 1;
              if (r5 === r7) { block = 105; continue; }
              if (r3 === r5) { block = 96; continue; }
              if (!(r3 === r4)) { block = 332; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 96:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 105:
              handler = 564;
              if (r3 === r5) { block = 440; continue; }
              if (r3 === r4) { block = 421; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8[0];
              r10 = r8.messages;
              r9 = r10.find;
              r8 = r7.p;
              r8 = make39007(r8);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[0] = r8;
              r7 = r7[0];
              if (r7) { block = 185; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 185:
              handler = 564;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r7[0];
              r11 = r9.messages;
              r10 = r11.filter;
              r9 = make39008(r8);
              r12 = Reflect.apply(r10, r11, [r9]);
              r11 = r12.sort;
              r9 = r7.p;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[8];
              r10 = void 0;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = r9.compareSiblings;
              r9 = Reflect.apply(r11, r12, [r9]);
              r8[1] = r9;
              r11 = r8[1];
              r9 = r11.findIndex;
              r8 = r8.p;
              r8 = make39009(r8);
              r9 = Reflect.apply(r9, r11, [r8]);
              r11 = r7[2];
              r7 = "prev";
              r8 = r5;
              if (!(r11 === r7)) { block = 305; continue; }
              r8 = -1;
            case 305:
              handler = 564;
              r7 = r1[0];
              r8 = r9 + r8;
              r7[2] = r8;
              r8 = r7[1];
              r7 = r7[2];
              r7 = r8[r7];
              if (r7) { block = 351; continue; }
            case 332:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 351:
              handler = 564;
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8.p;
              r9 = r9[57];
              r8 = r8[0];
              r11 = r7[1];
              r7 = r7[2];
              r7 = r11[r7];
              r7 = r7.id;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 421:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 440:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 449:
              handler = 564;
              r5 = 1;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(r7);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r8 = r7.p;
              r8 = r8[12];
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 536:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 555:
              handler = 564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 564:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 575:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 610; continue; }
              if (r3 === r4) { block = 598; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 598:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 610:
              handler = -1;
              throw r0;
            case 612:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38498 · ?anon_0_
  function make38498(env) {
    return H.capture(function fn38498() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 315; continue; }
              handler = 304;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 212; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 304;
              if (r3 === r5) { block = 203; continue; }
              if (r3 === r4) { block = 184; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r10 = r8[57];
              r9 = r7[0];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 184:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 203:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 212:
              handler = 304;
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r9 = r8[12];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 276:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 295:
              handler = 304;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 304:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 315:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38996
  function make38996(env) {
    return H.capture(function fn38996(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_listAttachments = value4.listAttachments;
      const get_id = arg1.id;
      return get_listAttachments(get_id);
    }, env);
  }

  // F38997
  function make38997(env) {
    return H.capture(function fn38997(arg1, arg2) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      const value2 = env[2];
      const value3 = value2[arg2];
      value[1] = value3;
      return value;
    }, env);
  }

  // F38998
  function make38998(env) {
    return H.capture(function fn38998(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F38999
  function make38999(env) {
    return H.capture(function fn38999(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_activeLeafId = value.activeLeafId;
      return get_id === get_activeLeafId;
    }, env);
  }

  // F39000
  function make39000(env) {
    return H.capture(function fn39000(arg1) {
      const get_status = arg1.status;
      return get_status === "rejected";
    }, env);
  }

  // F39001
  function make39001(env) {
    return H.capture(function fn39001(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      const get_id = value2.id;
      const value3 = [];
      value3[0] = get_id;
      const get_base64 = arg1.base64;
      value3[1] = get_base64;
      return value3;
    }, env);
  }

  // F39002
  function make39002(env) {
    return H.capture(function fn39002() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39221(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39222(scope);
    }, env);
  }

  // F39003
  function make39003(env) {
    return H.capture(function fn39003(arg1) {
      const get_p = env.p;
      const value = get_p[53];
      const value2 = env[0];
      const get_ownerChatId = value2.ownerChatId;
      const value3 = env[1];
      value(get_ownerChatId, value3, arg1);
      return void 0;
    }, env);
  }

  // F39004
  function make39004(env) {
    return H.capture(function fn39004(arg1) {
      const get_p = env.p;
      const value = get_p[53];
      const value2 = env[0];
      const get_ownerChatId = value2.ownerChatId;
      const get_taskId = value2.taskId;
      value(get_ownerChatId, get_taskId, arg1);
      return void 0;
    }, env);
  }

  // F39005 · onDelta
  function make39005(env) {
    return H.capture(function onDelta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env.p.p;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[9];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r6 = r3.isLocalChatDeleted;
            r4 = env.p;
            r3 = r4[0];
            r5 = r3.chatId;
            r5 = Reflect.apply(r6, r0, [r5]);
            if (r5) { block = 202; continue; }
            r5 = arg1;
            r6 = r5.text;
            if (r6) { block = 72; continue; }
            r6 = r5.thinking;
            if (!r6) { block = 113; continue; }
          case 72:
            r7 = env;
            r1 = true;
            r7[0] = r1;
            r6 = globalThis;
            r8 = H.globalValue("Date");
            r6 = r8.now;
            r6 = Reflect.apply(r6, r8, []);
            r8 = r7[2];
            if (r8) { block = 109; continue; }
            r7[2] = r6;
          case 109:
            r7[3] = r6;
          case 113:
            r6 = r4[2];
            r8 = r6.text;
            r7 = r5.text;
            r1 = null;
            if (!(r7 == r1)) { block = 137; continue; }
            r7 = "";
          case 137:
            r7 = r8 + r7;
            r6.text = r7;
            r7 = r6.thinking;
            r5 = r5.thinking;
            if (!(r5 == r1)) { block = 167; continue; }
            r5 = "";
          case 167:
            r5 = r7 + r5;
            r6.thinking = r5;
            r5 = r4[5];
            r4 = r5.schedule;
            r4 = Reflect.apply(r4, r5, []);
            r2 = r2[10];
            r1 = Reflect.apply(r2, r0, [r3]);
            return r0;
          case 202:
            return r0;
        }
      }
    }, env);
  }

  // F39006 · onProgress
  function make39006(env) {
    return H.capture(function onProgress(arg1) {
      const value = env[1];
      value.detail = arg1;
      const get_p = env.p;
      const value2 = get_p[5];
      const get_schedule = value2.schedule;
      Reflect.apply(get_schedule, value2, []);
      const value3 = env.p.p;
      const value4 = value3[10];
      const value5 = get_p[0];
      value4(value5);
      return void 0;
    }, env);
  }

  // F39007
  function make39007(env) {
    return H.capture(function fn39007(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F39008
  function make39008(env) {
    return H.capture(function fn39008(arg1) {
      const get_parentId = arg1.parentId;
      const value = env[0];
      const get_parentId2 = value.parentId;
      return get_parentId === get_parentId2;
    }, env);
  }

  // F39009
  function make39009(env) {
    return H.capture(function fn39009(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F39221
  function make39221(env) {
    return H.capture(function fn39221(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      return H.generator(make39292(scope));
    }, env);
  }

  // F39222
  function make39222(env) {
    return H.capture(function fn39222(arg1) {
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

  // F39292 · ?anon_0_
  function make39292(env) {
    return H.capture(function fn39292(arg1) {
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
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 283; continue; }
              handler = 272;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r7 = env.p;
              r5 = H.scope(null);
              r11 = r1[0];
              r5[0] = r11;
              r9 = r7.p;
              r8 = r9[1];
              if (!r8) { block = 113; continue; }
              r10 = r9[0];
              r9 = r10.find;
              r5 = make39320(r5);
              r5 = Reflect.apply(r9, r10, [r5]);
              if (r5) { block = 188; continue; }
            case 113:
              handler = 272;
              r7 = r7.p.p;
              r9 = r7[7];
              r10 = r9.default;
              r1[1] = r10;
              r9 = null;
              if (!(r10 == r9)) { block = 144; continue; }
              r7 = r7[7];
              r1[1] = r7;
            case 144:
              handler = 272;
              r7 = r1[1];
              r10 = r7.fs;
              r9 = r10.readFile;
              r7 = "base64";
              r9 = Reflect.apply(r9, r10, [r11, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 188:
              handler = 272;
              r7 = r8.get;
              r5 = r5.id;
              r7 = Reflect.apply(r7, r8, [r5]);
              r1[2] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 221; continue; }
              r5 = "";
              r1[2] = r5;
            case 221:
              handler = 272;
              r7 = r1[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 244:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 263:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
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

  // F39320
  function make39320(env) {
    return H.capture(function fn39320(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      return get_path === value;
    }, env);
  }

  return make2119(void 0);
};
