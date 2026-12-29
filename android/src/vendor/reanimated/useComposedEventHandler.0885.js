// Metro 885 · useComposedEventHandler
module.exports = function(H) {
  // F886
  function make886(env) {
    return H.capture(function module885(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposedEventHandler = make7374(scope);
      return void 0;
    }, env);
  }

  // F7374 · useComposedEventHandler
  function make7374(env) {
    return H.capture(function useComposedEventHandler(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_useComposedEventHandlerBase = value4.useComposedEventHandlerBase;
      return get_useComposedEventHandlerBase(arg1, void 0);
    }, env);
  }

  return make886(void 0);
};
