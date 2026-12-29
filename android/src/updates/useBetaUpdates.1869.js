// Metro 1869 · useBetaUpdates
module.exports = function(H) {
  // F1870
  function make1870(env) {
    return H.capture(function module1869(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make13009(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBetaUpdates = make13008(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F13008 · useBetaUpdates
  function make13008(env) {
    return H.capture(function useBetaUpdates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r9 = r3[0];
      r2 = r3[1];
      r4 = r2[1];
      r1 = void 0;
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.c;
      r0 = 1;
      r7 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[2];
      r8 = r4.useSyncExternalStore;
      r5 = r2[2];
      r5 = Reflect.apply(r9, r1, [r5]);
      r6 = r5.subscribeBetaUpdatesEnabled;
      r5 = r2[2];
      r5 = Reflect.apply(r9, r1, [r5]);
      r5 = r5.getBetaUpdatesEnabled;
      r2 = r2[2];
      r2 = Reflect.apply(r9, r1, [r2]);
      r2 = r2.getBetaUpdatesEnabled;
      r2 = Reflect.apply(r8, r1, [r6, r5, r2]);
      r6 = r7[0];
      r5 = globalThis;
      r9 = H.globalValue("Symbol");
      r8 = r9.for;
      r5 = "react.memo_cache_sentinel";
      r5 = Reflect.apply(r8, r9, [r5]);
      if (!(r6 === r5)) {
        r5 = r7[0];
      } else {
        r6 = [];
        r0 = 0;
        r7[r0] = r6;
        r5 = r6;
      }
      r4 = r4.useEffect;
      r3 = r3[3];
      r3 = Reflect.apply(r4, r1, [r3, r5]);
      return r2;
    }, env);
  }

  // F13009 · _temp
  function make13009(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_loadBetaUpdatesEnabled = value4.loadBetaUpdatesEnabled;
      get_loadBetaUpdatesEnabled();
      return void 0;
    }, env);
  }

  return make1870(void 0);
};
