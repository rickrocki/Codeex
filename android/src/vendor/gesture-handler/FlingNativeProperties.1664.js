// Metro 1664 · FlingNativeProperties
module.exports = function(H) {
  // F1665
  function make1665(env) {
    return H.capture(function module1664(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FlingNativeProperties = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["direction", "numberOfPointers"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.FlingNativeProperties = value4;
      return void 0;
    }, env);
  }

  return make1665(void 0);
};
