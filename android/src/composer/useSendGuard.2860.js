// Metro 2860 · useSendGuard
module.exports = function(H) {
  // F2861
  function make2861(env) {
    return H.capture(function module2860(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make18568(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ContextTrimmedNotice", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make18569(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "OfflineReadOnlyNotice", value3]);
      exports.useSendGuard = make18567(scope);
      const value4 = dependencies[0];
      const imported = metroRequire(value4);
      scope[2] = imported;
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_default = imported2.default;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const value7 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value7;
      const value8 = dependencies[1];
      const imported4 = metroRequire(value8);
      const get_default2 = imported4.default;
      const value9 = dependencies[3];
      const imported5 = metroRequire(value9);
      const value10 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value10;
      return void 0;
    }, env);
  }

  // F18567 · useSendGuard
  function make18567(env) {
    return H.capture(function useSendGuard(arg1, arg2) {
      const scope = H.scope(null);
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[0] = value2;
      value2.current = arg1;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(arg2);
      scope[1] = value3;
      value3.current = arg2;
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[4];
      const value7 = value4(value6);
      const get_useCompositionGuard = value7.useCompositionGuard;
      const get_useCallback = value.useCallback;
      const value8 = [];
      const value9 = make29363(scope);
      const value10 = get_useCallback(value9, value8);
      return get_useCompositionGuard(value10);
    }, env);
  }

  // F18568 · get
  function make18568(env) {
    return H.capture(function get() {
      const value = env[4];
      return value.default;
    }, env);
  }

  // F18569 · get
  function make18569(env) {
    return H.capture(function get() {
      const value = env[3];
      return value.default;
    }, env);
  }

  // F29363
  function make29363(env) {
    return H.capture(function fn29363(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      r2 = r2.current;
      r0 = void 0;
      if (!(r2)) {
        r3 = arg1;
        r2 = r1[0];
        r1 = r2.current;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  return make2861(void 0);
};
