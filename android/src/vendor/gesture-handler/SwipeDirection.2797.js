// Metro 2797 · SwipeDirection
module.exports = function(H) {
  // F2798
  function make2798(env) {
    return H.capture(function module2797(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make18351(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "SwipeDirection", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make18352(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "default", value3]);
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value6;
      return void 0;
    }, env);
  }

  // F18351 · get
  function make18351(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.SwipeDirection;
    }, env);
  }

  // F18352 · get
  function make18352(env) {
    return H.capture(function get() {
      const value = env[2];
      return value.default;
    }, env);
  }

  return make2798(void 0);
};
