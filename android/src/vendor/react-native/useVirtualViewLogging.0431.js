// Metro 431 · useVirtualViewLogging
module.exports = function(H) {
  // F432
  function make432(env) {
    return H.capture(function module431(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useVirtualViewLogging = make5451(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F5451 · useVirtualViewLogging
  function make5451(env) {
    return H.capture(function useVirtualViewLogging(arg1, arg2) {
      const value = env[0];
      const get_useRef = value.useRef;
      return get_useRef(null);
    }, env);
  }

  return make432(void 0);
};
