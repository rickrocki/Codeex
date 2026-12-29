// Metro 2920 · useChatProvenance
module.exports = function(H) {
  // F2921
  function make2921(env) {
    return H.capture(function module2920(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatProvenance = make18771(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18771 · useChatProvenance
  function make18771(env) {
    return H.capture(function useChatProvenance(arg1) {
      const scope = H.scope(env);
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[0] = value2;
      value2.current = arg1;
      const get_useCallback = value.useCallback;
      const value3 = [];
      const value4 = make29661(scope);
      return get_useCallback(value4, value3);
    }, env);
  }

  // F29661
  function make29661(env) {
    return H.capture(function fn29661() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_collectProvenance = value4.collectProvenance;
      const value5 = env[0];
      const get_current = value5.current;
      const value6 = Reflect.apply(get_current, value5, []);
      return get_collectProvenance(value6);
    }, env);
  }

  return make2921(void 0);
};
