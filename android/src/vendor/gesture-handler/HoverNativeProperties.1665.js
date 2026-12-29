// Metro 1665 · HoverNativeProperties
module.exports = function(H) {
  // F1666
  function make1666(env) {
    return H.capture(function module1665(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HoverNativeProperties = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["hoverEffect"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.HoverNativeProperties = value4;
      return void 0;
    }, env);
  }

  return make1666(void 0);
};
