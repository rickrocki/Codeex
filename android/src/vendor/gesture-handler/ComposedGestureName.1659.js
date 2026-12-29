// Metro 1659 · ComposedGestureName
module.exports = function(H) {
  // F1660
  function make1660(env) {
    return H.capture(function module1659(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11708(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ComposedGestureName", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11709(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "SingleGestureName", value3]);
      return void 0;
    }, env);
  }

  // F11708 · get
  function make11708(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ComposedGestureName;
    }, env);
  }

  // F11709 · get
  function make11709(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.SingleGestureName;
    }, env);
  }

  return make1660(void 0);
};
