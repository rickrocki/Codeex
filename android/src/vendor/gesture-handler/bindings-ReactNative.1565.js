// Metro 1565 · bindings-ReactNative
module.exports = function(H) {
  // F1566
  function make1566(env) {
    return H.capture(function module1565(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_findNodeHandle = imported.findNodeHandle;
      exports.default = get_findNodeHandle;
      return void 0;
    }, env);
  }

  return make1566(void 0);
};
