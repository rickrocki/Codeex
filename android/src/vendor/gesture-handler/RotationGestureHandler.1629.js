// Metro 1629 · RotationGestureHandler
module.exports = function(H) {
  // F1630
  function make1630(env) {
    return H.capture(function module1629(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RotationGestureHandler = void 0;
      exports.rotationHandlerName = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      exports.rotationHandlerName = "RotationGestureHandler";
      const get_default2 = value4.default;
      const value5 = {name: "RotationGestureHandler", allowedProps: null, config: null};
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const get_baseGestureHandlerProps = imported3.baseGestureHandlerProps;
      value5.allowedProps = get_baseGestureHandlerProps;
      const value7 = {};
      value5.config = value7;
      const value8 = get_default2(value5);
      exports.RotationGestureHandler = value8;
      return void 0;
    }, env);
  }

  return make1630(void 0);
};
