// Metro 1793 · usePromoScene
module.exports = function(H) {
  // F1794
  function make1794(env) {
    return H.capture(function module1793(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_readPromoScene = make12446(void 0);
      scope[2] = fn_readPromoScene;
      const fn_subscribePromoScene = make12447(scope);
      scope[3] = fn_subscribePromoScene;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearPromoScene = make12445(void 0);
      exports.readPromoScene = fn_readPromoScene;
      exports.setPromoScene = make12444(void 0);
      exports.subscribePromoScene = fn_subscribePromoScene;
      exports.usePromoScene = make12448(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F12444 · setPromoScene
  function make12444(env) {
    return H.capture(function setPromoScene(arg1) {
      return void 0;
    }, env);
  }

  // F12445 · clearPromoScene
  function make12445(env) {
    return H.capture(function clearPromoScene() {
      return void 0;
    }, env);
  }

  // F12446 · readPromoScene
  function make12446(env) {
    return H.capture(function readPromoScene() {
      return null;
    }, env);
  }

  // F12447 · subscribePromoScene
  function make12447(env) {
    return H.capture(function subscribePromoScene(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make23726(scope);
    }, env);
  }

  // F12448 · usePromoScene
  function make12448(env) {
    return H.capture(function usePromoScene() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[3];
      const value3 = env[2];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F23726
  function make23726(env) {
    return H.capture(function fn23726() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1794(void 0);
};
