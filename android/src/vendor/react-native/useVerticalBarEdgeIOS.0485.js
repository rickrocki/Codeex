// Metro 485 · useVerticalBarEdgeIOS
module.exports = function(H) {
  // F486
  function make486(env) {
    return H.capture(function module485(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make5566(void 0);
      scope[4] = make5567(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5568(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[3];
      const imported6 = metroRequire(value7);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value8 = dependencies[0];
      const imported7 = metroRequire(value8);
      const get_default4 = imported7.default;
      const value9 = dependencies[4];
      const imported8 = metroRequire(value9);
      const value10 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[0] = value10;
      const value11 = dependencies[5];
      const imported9 = metroRequire(value11);
      scope[1] = imported9;
      return void 0;
    }, env);
  }

  // F5566 · subscribe
  function make5566(env) {
    return H.capture(function subscribe(arg1) {
      return make19942(void 0);
    }, env);
  }

  // F5567 · getSnapshot
  function make5567(env) {
    return H.capture(function getSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = r3[2];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r3[0];
        r4 = r2.default;
        r2 = r4.getVerticalBarEdgeIOS;
        r2 = Reflect.apply(r2, r4, []);
        r3[2] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F5568 · useVerticalBarEdgeIOS
  function make5568(env) {
    return H.capture(function useVerticalBarEdgeIOS() {
      const value = env[1];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[3];
      const value3 = env[4];
      return get_useSyncExternalStore(value2, value3);
    }, env);
  }

  // F19942
  function make19942(env) {
    return H.capture(function fn19942() {
      return void 0;
    }, env);
  }

  return make486(void 0);
};
