// Metro 2940 · useLocalChat
module.exports = function(H) {
  // F2941
  function make2941(env) {
    return H.capture(function module2940(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {useLocalChat: true, getLocalChatApi: true, LOCAL_AGENT_DB_NAME: true, LOCAL_AGENT_SCHEMA_VERSION: true, ensureLocalAgentDirectory: true, localAgentDb: true, localAgentDirectory: true, getActiveLeaf: true, insertMessage: true, insertSiblingAndActivate: true, listMessages: true, setActiveLeaf: true, updateMessage: true, attachmentDirectory: true, deleteAttachments: true, insertAttachment: true, listAttachments: true, saveAttachmentFile: true, parseChatStreamData: true, streamChatCompletion: true, siblingIndexById: true, traceActivePath: true};
      scope[3] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make18916(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "LOCAL_AGENT_DB_NAME", value3]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make18917(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "LOCAL_AGENT_SCHEMA_VERSION", value4]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make18918(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "attachmentDirectory", value5]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make18919(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "deleteAttachments", value6]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make18920(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "ensureLocalAgentDirectory", value7]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make18921(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "getActiveLeaf", value8]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make18922(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "getLocalChatApi", value9]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make18923(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "insertAttachment", value10]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make18924(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "insertMessage", value11]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make18925(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "insertSiblingAndActivate", value12]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make18926(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "listAttachments", value13]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make18927(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "listMessages", value14]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make18928(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "localAgentDb", value15]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make18929(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "localAgentDirectory", value16]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make18930(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "parseChatStreamData", value17]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make18931(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "saveAttachmentFile", value18]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make18932(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "setActiveLeaf", value19]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make18933(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "siblingIndexById", value20]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make18934(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "streamChatCompletion", value21]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make18935(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "traceActivePath", value22]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make18936(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "updateMessage", value23]);
      exports.useLocalChat = make18915(scope);
      const global_Object23 = H.globalValue("Object");
      const get_keys = global_Object23.keys;
      const value24 = dependencies[6];
      const imported = metroRequire(value24);
      const value25 = Reflect.apply(get_keys, global_Object23, [imported]);
      const get_forEach = value25.forEach;
      const value26 = make18937(scope);
      Reflect.apply(get_forEach, value25, [value26]);
      return void 0;
    }, env);
  }

  // F18915 · useLocalChat
  function make18915(env) {
    return H.capture(function useLocalChat(arg1) {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_useT = value4.useT;
      const value5 = get_useT();
      const value6 = value2[8];
      const value7 = value(value6);
      const get_setLocalAgentText = value7.setLocalAgentText;
      get_setLocalAgentText(value5);
      const value8 = value2[3];
      const value9 = value(value8);
      const get_useLocalChat = value9.useLocalChat;
      return get_useLocalChat(arg1);
    }, env);
  }

  // F18916 · get
  function make18916(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.LOCAL_AGENT_DB_NAME;
    }, env);
  }

  // F18917 · get
  function make18917(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.LOCAL_AGENT_SCHEMA_VERSION;
    }, env);
  }

  // F18918 · get
  function make18918(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.attachmentDirectory;
    }, env);
  }

  // F18919 · get
  function make18919(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.deleteAttachments;
    }, env);
  }

  // F18920 · get
  function make18920(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ensureLocalAgentDirectory;
    }, env);
  }

  // F18921 · get
  function make18921(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.getActiveLeaf;
    }, env);
  }

  // F18922 · get
  function make18922(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.getLocalChatApi;
    }, env);
  }

  // F18923 · get
  function make18923(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.insertAttachment;
    }, env);
  }

  // F18924 · get
  function make18924(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.insertMessage;
    }, env);
  }

  // F18925 · get
  function make18925(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.insertSiblingAndActivate;
    }, env);
  }

  // F18926 · get
  function make18926(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.listAttachments;
    }, env);
  }

  // F18927 · get
  function make18927(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.listMessages;
    }, env);
  }

  // F18928 · get
  function make18928(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.localAgentDb;
    }, env);
  }

  // F18929 · get
  function make18929(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.localAgentDirectory;
    }, env);
  }

  // F18930 · get
  function make18930(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.parseChatStreamData;
    }, env);
  }

  // F18931 · get
  function make18931(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.saveAttachmentFile;
    }, env);
  }

  // F18932 · get
  function make18932(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.setActiveLeaf;
    }, env);
  }

  // F18933 · get
  function make18933(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.siblingIndexById;
    }, env);
  }

  // F18934 · get
  function make18934(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.streamChatCompletion;
    }, env);
  }

  // F18935 · get
  function make18935(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.traceActivePath;
    }, env);
  }

  // F18936 · get
  function make18936(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.updateMessage;
    }, env);
  }

  // F18937
  function make18937(env) {
    return H.capture(function fn18937(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[6];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make29770(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29770 · get
  function make29770(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[6];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make2941(void 0);
};
