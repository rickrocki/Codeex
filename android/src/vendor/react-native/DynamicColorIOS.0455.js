// Metro 455 · DynamicColorIOS
module.exports = function(H) {
  // F456
  function make456(env) {
    return H.capture(function module455(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DynamicColorIOS = void 0;
      exports.DynamicColorIOS = make5478(void 0);
      return void 0;
    }, env);
  }

  // F5478 · DynamicColorIOS
  function make5478(env) {
    return H.capture(function DynamicColorIOS(arg1) {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["DynamicColorIOS is not available on this platform."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make456(void 0);
};
