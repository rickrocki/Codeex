// Metro 1714 · initialize
module.exports = function(H) {
  // F1715
  function make1715(env) {
    return H.capture(function module1714(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.initialize = make11790(scope);
      return void 0;
    }, env);
  }

  // F11790 · initialize
  function make11790(env) {
    return H.capture(function initialize() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_startListening = value4.startListening;
      get_startListening();
      return void 0;
    }, env);
  }

  return make1715(void 0);
};
