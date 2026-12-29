// Metro 1673 · AnimatedNativeDetector
module.exports = function(H) {
  // F1674
  function make1674(env) {
    return H.capture(function module1673(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnimatedNativeDetector = void 0;
      exports.GestureDetectorType = void 0;
      exports.nativeDetectorStyles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      const value6 = {};
      value6.Native = 0;
      value6[0] = "Native";
      value6.Virtual = 1;
      value6[1] = "Virtual";
      value6.Intercepting = 2;
      value6[2] = "Intercepting";
      exports.GestureDetectorType = value6;
      const get_Animated = imported.Animated;
      const get_createAnimatedComponent = get_Animated.createAnimatedComponent;
      const get_default2 = value5.default;
      const value7 = Reflect.apply(get_createAnimatedComponent, get_Animated, [get_default2]);
      exports.AnimatedNativeDetector = value7;
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value8 = {detector: null};
      const value9 = {display: "contents"};
      value8.detector = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value8]);
      exports.nativeDetectorStyles = value10;
      return void 0;
    }, env);
  }

  return make1674(void 0);
};
