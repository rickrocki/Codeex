// Metro 1857 · WebView
module.exports = function(H) {
  // F1858
  function make1858(env) {
    return H.capture(function module1857(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make12964(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "WebView", value2]);
      exports.default = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value5;
      const get_default2 = value5.default;
      exports.default = get_default2;
      return void 0;
    }, env);
  }

  // F12964 · get
  function make12964(env) {
    return H.capture(function get() {
      const value = env[0];
      return value.default;
    }, env);
  }

  return make1858(void 0);
};
