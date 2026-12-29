// Metro 1569 · customDirectEventTypes
module.exports = function(H) {
  // F1570
  function make1570(env) {
    return H.capture(function module1569(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11385(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "customDirectEventTypes", value2]);
      return void 0;
    }, env);
  }

  // F11385 · get
  function make11385(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.customDirectEventTypes;
    }, env);
  }

  return make1570(void 0);
};
