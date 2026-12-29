// Metro 1280 · usePageVisible
module.exports = function(H) {
  // F1281
  function make1281(env) {
    return H.capture(function module1280(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PageVisibleProvider = make9806(scope);
      exports.usePageVisible = make9807(scope);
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
      const value6 = Reflect.apply(get_createContext, get_default2, [true]);
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F9806 · PageVisibleProvider
  function make9806(env) {
    return H.capture(function PageVisibleProvider(arg1) {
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
            r5 = r2.visible;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 70; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 70; continue; }
            r2 = r4[2];
            block = 132; continue;
          case 70:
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
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F9807 · usePageVisible
  function make9807(env) {
    return H.capture(function usePageVisible() {
      const value = env[2];
      const get_default = value.default;
      const get_useContext = get_default.useContext;
      const value2 = env[4];
      return Reflect.apply(get_useContext, get_default, [value2]);
    }, env);
  }

  return make1281(void 0);
};
