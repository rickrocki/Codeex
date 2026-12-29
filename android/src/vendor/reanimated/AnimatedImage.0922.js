// Metro 922 · AnimatedImage
module.exports = function(H) {
  // F923
  function make923(env) {
    return H.capture(function module922(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnimatedImage = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_createAnimatedComponent = imported2.createAnimatedComponent;
      const get_Image = imported.Image;
      const value4 = get_createAnimatedComponent(get_Image);
      exports.AnimatedImage = value4;
      return void 0;
    }, env);
  }

  return make923(void 0);
};
