// Metro 1991 · useRenderNode
module.exports = function(H) {
  // F1992
  function make1992(env) {
    return H.capture(function module1991(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make13943(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiRenderProvider = make13941(scope);
      exports.useRenderNode = make13942(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      const get_createContext = imported.createContext;
      const value4 = get_createContext(null);
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F13941 · GenuiRenderProvider
  function make13941(env) {
    return H.capture(function GenuiRenderProvider(arg1) {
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
            r4 = r4[2];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.render;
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

  // F13942 · useRenderNode
  function make13942(env) {
    return H.capture(function useRenderNode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[2];
      r3 = r1.useContext;
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F13943 · _temp
  function make13943(env) {
    return H.capture(function _temp() {
      return null;
    }, env);
  }

  return make1992(void 0);
};
