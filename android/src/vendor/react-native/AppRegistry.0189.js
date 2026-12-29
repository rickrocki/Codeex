// Metro 189 · AppRegistry
module.exports = function(H) {
  // F190
  function make190(env) {
    return H.capture(function module189(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AppRegistry = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      exports.AppRegistry = value7;
      const get_registerComponent = value7.registerComponent;
      const value8 = make4424(void 0);
      Reflect.apply(get_registerComponent, value7, ["LogBox", value8]);
      global.RN$AppRegistry = value7;
      const get_default3 = value4.default;
      get_default3("AppRegistry", value7);
      return void 0;
    }, env);
  }

  // F4424
  function make4424(env) {
    return H.capture(function fn4424() {
      return make19520(void 0);
    }, env);
  }

  // F19520 · NoOp
  function make19520(env) {
    return H.capture(function NoOp() {
      return null;
    }, env);
  }

  return make190(void 0);
};
