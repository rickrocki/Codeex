// Metro 1662 · TapNativeProperties
module.exports = function(H) {
  // F1663
  function make1663(env) {
    return H.capture(function module1662(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TapNativeProperties = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["minPointers", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDurationMs", "maxDelayMs", "maxDist"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.TapNativeProperties = value4;
      return void 0;
    }, env);
  }

  return make1663(void 0);
};
