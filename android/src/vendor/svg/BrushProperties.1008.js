// Metro 1008 · BrushProperties
module.exports = function(H) {
  // F1009
  function make1009(env) {
    return H.capture(function module1008(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BrushProperties = void 0;
      const value2 = ["fill", "stroke", "stopColor", "floodColor", "lightingColor"];
      exports.BrushProperties = value2;
      return void 0;
    }, env);
  }

  return make1009(void 0);
};
