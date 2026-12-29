// Metro 1946 · useGenuiActions
module.exports = function(H) {
  // F1947
  function make1947(env) {
    return H.capture(function module1946(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiActionProvider = make13672(scope);
      exports.GenuiRichText = make13674(scope);
      exports.alignOf = make13676(void 0);
      exports.formatGenuiAction = make13675(void 0);
      exports.useGenuiActions = make13673(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const get_createContext = value4.createContext;
      const value9 = get_createContext(null);
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F13672 · GenuiActionProvider
  function make13672(env) {
    return H.capture(function GenuiActionProvider(arg1) {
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
            r4 = r4[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.value;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 70; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 70; continue; }
            r2 = r4[2];
            block = 132; continue;
          case 70:
            r7 = r3[4];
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
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F13673 · useGenuiActions
  function make13673(env) {
    return H.capture(function useGenuiActions() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[5];
      return get_useContext(value2);
    }, env);
  }

  // F13674 · GenuiRichText
  function make13674(env) {
    return H.capture(function GenuiRichText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[5];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 3;
            r5 = Reflect.apply(r5, r1, [r0]);
            r10 = r3.content;
            r6 = r3.size;
            r3 = r3.mono;
            r7 = 14;
            if (r6 === r1) { block = 64; continue; }
            r7 = r6;
          case 64:
            if (r10) { block = 71; continue; }
            r2 = null;
            return r2;
          case 71:
            r6 = r10;
            if (!r3) { block = 108; continue; }
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r9 = r3.concat;
            r8 = "\n```";
            r3 = "```\n";
            r6 = Reflect.apply(r9, r3, [r10, r8]);
          case 108:
            r3 = r5[0];
            if (!(r3 === r7)) { block = 130; continue; }
            r3 = r5[1];
            if (!(r3 === r6)) { block = 130; continue; }
            r3 = r5[2];
            block = 195; continue;
          case 130:
            r8 = r4[4];
            r9 = r8.jsx;
            r4 = r4[3];
            r8 = r4.default;
            r4 = {size: null, highlight: void 0, children: null};
            r4.size = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r4;
            r3 = r4;
          case 195:
            return r3;
        }
      }
    }, env);
  }

  // F13675 · formatGenuiAction
  function make13675(env) {
    return H.capture(function formatGenuiAction(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {action: null, payload: null};
      const get_action = arg1.action;
      value.action = get_action;
      const get_payload = arg1.payload;
      value.payload = get_payload;
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "[genui-action] ", [value2]);
    }, env);
  }

  // F13676 · alignOf
  function make13676(env) {
    return H.capture(function alignOf(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "center";
            if (r1 === r0) { block = 23; continue; }
            r0 = "left";
            r2 = "right";
            if (!(r1 === r2)) { block = 26; continue; }
          case 23:
            r0 = r1;
          case 26:
            return r0;
        }
      }
    }, env);
  }

  return make1947(void 0);
};
