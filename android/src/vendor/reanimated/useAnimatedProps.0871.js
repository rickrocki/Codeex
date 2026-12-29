// Metro 871 · useAnimatedProps
module.exports = function(H) {
  // F872
  function make872(env) {
    return H.capture(function module871(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedProps = void 0;
      exports.useAnimatedProps = make7353(scope);
      return void 0;
    }, env);
  }

  // F7353 · useAnimatedPropsInternal
  function make7353(env) {
    return H.capture(function useAnimatedPropsInternal(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_useAnimatedStyle = value4.useAnimatedStyle;
      return get_useAnimatedStyle(arg1, arg2, arg3, true);
    }, env);
  }

  return make872(void 0);
};
