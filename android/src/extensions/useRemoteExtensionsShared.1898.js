// Metro 1898 · useRemoteExtensionsShared
module.exports = function(H) {
  // F1899
  function make1899(env) {
    return H.capture(function module1898(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RemoteExtensionsProvider = make13414(scope);
      exports.useRemoteExtensionsShared = make13415(scope);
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
      const get_default2 = value4.default;
      const get_createContext = get_default2.createContext;
      const value6 = Reflect.apply(get_createContext, get_default2, [null]);
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F13414 · RemoteExtensionsProvider
  function make13414(env) {
    return H.capture(function RemoteExtensionsProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r8 = r3[0];
            r2 = r3[1];
            r4 = r2[3];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r5.api;
            r6 = r5.children;
            r5 = r2[4];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useDevMode;
            r5 = Reflect.apply(r5, r1, []);
            r2 = r2[5];
            r2 = Reflect.apply(r8, r1, [r2]);
            r2 = r2.useRemoteExtensions;
            r5 = Reflect.apply(r2, r1, [r7, r5]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 110; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 110; continue; }
            r2 = r4[2];
            block = 172; continue;
          case 110:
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
          case 172:
            return r2;
        }
      }
    }, env);
  }

  // F13415 · useRemoteExtensionsShared
  function make13415(env) {
    return H.capture(function useRemoteExtensionsShared() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      r3 = r2.default;
      r2 = r3.useContext;
      r1 = r1[4];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(r1 === r0)) {
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "useRemoteExtensionsShared requires RemoteExtensionsProvider";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  return make1899(void 0);
};
