// Metro 1661 · PanNativeProperties
module.exports = function(H) {
  // F1662
  function make1662(env) {
    return H.capture(function module1661(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PanNativeProperties = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["minDist", "avgTouches", "enableTrackpadTwoFingerGesture", "minPointers", "maxPointers", "minVelocity", "minVelocityX", "minVelocityY", "activateAfterLongPress", "activeOffsetYStart", "activeOffsetYEnd", "activeOffsetXStart", "activeOffsetXEnd", "failOffsetYStart", "failOffsetYEnd", "failOffsetXStart", "failOffsetXEnd"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.PanNativeProperties = value4;
      return void 0;
    }, env);
  }

  return make1662(void 0);
};
