// Metro 1953 · useChatFileLink
module.exports = function(H) {
  // F1954
  function make1954(env) {
    return H.capture(function module1953(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatFileLinkProvider = make13716(scope);
      exports.ChatFileMentionsProvider = make13717(scope);
      exports.useChatFileLink = make13718(scope);
      exports.useChatFileMentions = make13719(scope);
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
      const get_createContext2 = value4.createContext;
      const value7 = [];
      const value8 = get_createContext2(value7);
      scope[5] = value8;
      return void 0;
    }, env);
  }

  // F13716 · ChatFileLinkProvider
  function make13716(env) {
    return H.capture(function ChatFileLinkProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.open;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 71; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 71; continue; }
            r2 = r4[2];
            block = 133; continue;
          case 71:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[4];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 133:
            return r2;
        }
      }
    }, env);
  }

  // F13717 · ChatFileMentionsProvider
  function make13717(env) {
    return H.capture(function ChatFileMentionsProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.files;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 71; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 71; continue; }
            r2 = r4[2];
            block = 133; continue;
          case 71:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[5];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 133:
            return r2;
        }
      }
    }, env);
  }

  // F13718 · useChatFileLink
  function make13718(env) {
    return H.capture(function useChatFileLink() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[4];
      return get_useContext(value2);
    }, env);
  }

  // F13719 · useChatFileMentions
  function make13719(env) {
    return H.capture(function useChatFileMentions() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[5];
      return get_useContext(value2);
    }, env);
  }

  return make1954(void 0);
};
