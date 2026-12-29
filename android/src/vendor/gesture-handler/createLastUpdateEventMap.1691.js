// Metro 1691 · createLastUpdateEventMap
module.exports = function(H) {
  // F1692
  function make1692(env) {
    return H.capture(function module1691(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createLastUpdateEventMap = make11755(scope);
      return void 0;
    }, env);
  }

  // F11755 · createLastUpdateEventMap
  function make11755(env) {
    return H.capture(function createLastUpdateEventMap() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.Worklets;
      r1 = null;
      r1 = r5 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.createShareable;
      }
      if (!(r4 === r0)) {
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r4 = r4.Worklets;
        r4 = r4.UIRuntimeId;
        if (!(r4 === r0)) {
          r4 = r2[0];
          r4 = Reflect.apply(r3, r0, [r4]);
          r4 = r4.Reanimated;
          if (!(r4 === r0)) {
            r4 = r2[0];
            r4 = Reflect.apply(r3, r0, [r4]);
            r5 = r4.Worklets;
            r4 = r5.createShareable;
            r2 = r2[0];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.Worklets;
            r3 = r2.UIRuntimeId;
            r2 = globalThis;
            r2 = H.globalValue("Map");
            r6 = void 0;
            r9 = r6;
            r2 = Reflect.construct(r2, []);
            r2 = H.isObject(r2) ? r2 : r6;
            r2 = Reflect.apply(r4, r5, [r3, r2]);
            return r2;
          }
        }
      }
      return r0;
    }, env);
  }

  return make1692(void 0);
};
