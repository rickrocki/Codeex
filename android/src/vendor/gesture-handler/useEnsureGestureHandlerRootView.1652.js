// Metro 1652 · useEnsureGestureHandlerRootView
module.exports = function(H) {
  // F1653
  function make1653(env) {
    return H.capture(function module1652(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useEnsureGestureHandlerRootView = make11675(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = dependencies[1];
      metroRequire(value3);
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const get_default = imported2.default;
      const value5 = dependencies[3];
      const imported3 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported2, [imported3]);
      scope[1] = value6;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      Reflect.apply(get_concat, "", ["GestureDetector must be used as a descendant of GestureHandlerRootView. Otherwise the gestures will not be recognized. See https://docs.swmansion.com/react-native-gesture-handler/docs/fundamentals/installation for more details.", " In Jest, wrap the rendered tree in GestureHandlerRootView or disable this check by adding 'react-native-gesture-handler/jest-setup/disableRootViewCheck.js' to setupFiles. See https://docs.swmansion.com/react-native-gesture-handler/docs/guides/testing#rendering-without-gesturehandlerrootview for more details."]);
      return void 0;
    }, env);
  }

  // F11675 · useEnsureGestureHandlerRootView
  function make11675(env) {
    return H.capture(function useEnsureGestureHandlerRootView() {
      const value = env[0];
      const get_use = value.use;
      const value2 = env[1];
      const get_default = value2.default;
      get_use(get_default);
      return void 0;
    }, env);
  }

  return make1653(void 0);
};
