// Metro 1660 · ComposedGestureName
module.exports = function(H) {
  // F1661
  function make1661(env) {
    return H.capture(function module1660(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ComposedGestureName = void 0;
      exports.SingleGestureName = void 0;
      const value2 = {};
      value2.Tap = "TapGestureHandler";
      value2.LongPress = "LongPressGestureHandler";
      value2.Pan = "PanGestureHandler";
      value2.Pinch = "PinchGestureHandler";
      value2.Rotation = "RotationGestureHandler";
      value2.Fling = "FlingGestureHandler";
      value2.Manual = "ManualGestureHandler";
      value2.Native = "NativeViewGestureHandler";
      value2.Hover = "HoverGestureHandler";
      exports.SingleGestureName = value2;
      const value3 = {};
      value3.Simultaneous = "SimultaneousGesture";
      value3.Exclusive = "ExclusiveGesture";
      value3.Race = "RaceGesture";
      exports.ComposedGestureName = value3;
      return void 0;
    }, env);
  }

  return make1661(void 0);
};
