// Metro 2474 · canPreviewGoBack
module.exports = function(H) {
  // F2475
  function make2475(env) {
    return H.capture(function module2474(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canPreviewGoBack = make17051(scope);
      exports.goPreviewBack = make17052(scope);
      exports.registerPreviewHistory = make17050(scope);
      scope[0] = null;
      return void 0;
    }, env);
  }

  // F17050 · registerPreviewHistory
  function make17050(env) {
    return H.capture(function registerPreviewHistory(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      env[0] = arg1;
      return make27425(scope);
    }, env);
  }

  // F17051 · canPreviewGoBack
  function make17051(env) {
    return H.capture(function canPreviewGoBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.canGoBack;
        r1 = Reflect.apply(r2, r3, []);
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F17052 · goPreviewBack
  function make17052(env) {
    return H.capture(function goPreviewBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.goBack;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27425
  function make27425(env) {
    return H.capture(function fn27425() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[0];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[0] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2475(void 0);
};
