// Metro 1606 · TapGestureHandler
module.exports = function(H) {
  // F1607
  function make1607(env) {
    return H.capture(function module1606(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TapGestureHandler = void 0;
      exports.tapGestureHandlerProps = void 0;
      exports.tapHandlerName = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
      exports.tapGestureHandlerProps = value5;
      exports.tapHandlerName = "TapGestureHandler";
      const get_default2 = value4.default;
      const value6 = {name: "TapGestureHandler", allowedProps: null, config: null};
      const value7 = dependencies[2];
      const imported3 = metroRequire(value7);
      const get_baseGestureHandlerProps = imported3.baseGestureHandlerProps;
      const value8 = [];
      const value9 = H.append(value8, get_baseGestureHandlerProps, 0);
      H.append(value8, value5, value9);
      value6.allowedProps = value8;
      const value10 = {shouldCancelWhenOutside: true};
      value6.config = value10;
      const value11 = get_default2(value6);
      exports.TapGestureHandler = value11;
      return void 0;
    }, env);
  }

  return make1607(void 0);
};
