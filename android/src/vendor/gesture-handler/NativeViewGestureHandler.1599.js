// Metro 1599 · NativeViewGestureHandler
module.exports = function(H) {
  // F1600
  function make1600(env) {
    return H.capture(function module1599(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativeViewGestureHandler = void 0;
      exports.nativeViewGestureHandlerProps = void 0;
      exports.nativeViewHandlerName = void 0;
      exports.nativeViewProps = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = ["shouldActivateOnStart", "disallowInterruption"];
      exports.nativeViewGestureHandlerProps = value5;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const get_baseGestureHandlerProps = imported3.baseGestureHandlerProps;
      const value7 = [];
      const value8 = H.append(value7, get_baseGestureHandlerProps, 0);
      H.append(value7, value5, value8);
      exports.nativeViewProps = value7;
      exports.nativeViewHandlerName = "NativeViewGestureHandler";
      const get_default2 = value4.default;
      const value9 = {name: "NativeViewGestureHandler", allowedProps: null, config: null};
      value9.allowedProps = value7;
      const value10 = {};
      value9.config = value10;
      const value11 = get_default2(value9);
      exports.NativeViewGestureHandler = value11;
      return void 0;
    }, env);
  }

  return make1600(void 0);
};
