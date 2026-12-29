// Metro 1708 · useCompetingGestures
module.exports = function(H) {
  // F1709
  function make1709(env) {
    return H.capture(function module1708(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11783(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "useCompetingGestures", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11784(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "useExclusiveGestures", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11785(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "useSimultaneousGestures", value4]);
      return void 0;
    }, env);
  }

  // F11783 · get
  function make11783(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.useCompetingGestures;
    }, env);
  }

  // F11784 · get
  function make11784(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.useExclusiveGestures;
    }, env);
  }

  // F11785 · get
  function make11785(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.useSimultaneousGestures;
    }, env);
  }

  return make1709(void 0);
};
