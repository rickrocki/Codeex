// Metro 921 · AnimatedView
module.exports = function(H) {
  // F922
  function make922(env) {
    return H.capture(function module921(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnimatedView = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_createAnimatedComponent = imported2.createAnimatedComponent;
      const get_View = imported.View;
      const value4 = get_createAnimatedComponent(get_View);
      exports.AnimatedView = value4;
      return void 0;
    }, env);
  }

  return make922(void 0);
};
