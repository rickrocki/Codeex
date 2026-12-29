// Metro 908 · createAnimatedPropAdapter
module.exports = function(H) {
  // F909
  function make909(env) {
    return H.capture(function module908(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createAnimatedPropAdapter = make7415(scope);
      return void 0;
    }, env);
  }

  // F7415 · createAnimatedPropAdapter
  function make7415(env) {
    return H.capture(function createAnimatedPropAdapter(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["`createAnimatedPropAdapter` is no longer necessary in Reanimated 4 and will be removed in next version. Please remove this call from your code and pass the adapter function directly."]);
      return arg1;
    }, env);
  }

  return make909(void 0);
};
