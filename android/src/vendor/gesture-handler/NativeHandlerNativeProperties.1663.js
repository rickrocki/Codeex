// Metro 1663 · NativeHandlerNativeProperties
module.exports = function(H) {
  // F1664
  function make1664(env) {
    return H.capture(function module1663(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativeHandlerNativeProperties = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["shouldActivateOnStart", "disallowInterruption", "yieldsToContinuousGestures", "delaysChildPressedState"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.NativeHandlerNativeProperties = value4;
      return void 0;
    }, env);
  }

  return make1664(void 0);
};
