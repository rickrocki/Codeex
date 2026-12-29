// Metro 1621 · useViewRefHandler
module.exports = function(H) {
  // F1622
  function make1622(env) {
    return H.capture(function module1621(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useViewRefHandler = make11567(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F11567 · useViewRefHandler
  function make11567(env) {
    return H.capture(function useViewRefHandler(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[2];
      const get_useCallback = value.useCallback;
      const value2 = [];
      value2[0] = arg1;
      value2[1] = arg2;
      const value3 = make23183(scope);
      return get_useCallback(value3, value2);
    }, env);
  }

  // F23183
  function make23183(env) {
    return H.capture(function fn23183(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r1 = null;
      if (!(r5 === r1)) {
        r3 = env;
        r4 = r3[0];
        r4.viewRef = r5;
        r5 = r4.previousViewTag;
        r0 = -1;
        if (!(!(r5 === r0))) {
          r5 = env.p;
          r6 = r5[3];
          r6 = r6.default;
          r7 = r5[0];
          r5 = r5[1];
          r5 = r5[3];
          r1 = void 0;
          r5 = Reflect.apply(r7, r1, [r5]);
          r7 = r5.resolveHostInstance;
          r5 = r4.viewRef;
          r5 = Reflect.apply(r7, r1, [r5]);
          r5 = Reflect.apply(r6, r1, [r5]);
          r4.previousViewTag = r5;
        }
        r4 = r4.firstRender;
        if (!(r4)) {
          r3 = r3[1];
          r2 = true;
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1622(void 0);
};
