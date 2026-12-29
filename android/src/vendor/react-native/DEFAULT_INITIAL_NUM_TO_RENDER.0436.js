// Metro 436 · DEFAULT_INITIAL_NUM_TO_RENDER
module.exports = function(H) {
  // F437
  function make437(env) {
    return H.capture(function module436(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_INITIAL_NUM_TO_RENDER = void 0;
      exports.FALLBACK_ESTIMATED_HEIGHT = void 0;
      exports.FALLBACK_ESTIMATED_WIDTH = void 0;
      exports.INITIAL_NUM_TO_RENDER = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      exports.DEFAULT_INITIAL_NUM_TO_RENDER = 7;
      exports.INITIAL_NUM_TO_RENDER = 7;
      const get_default2 = value4.default;
      const get_get = get_default2.get;
      const value5 = Reflect.apply(get_get, get_default2, ["window"]);
      const get_height = value5.height;
      const value6 = get_height / 7;
      exports.FALLBACK_ESTIMATED_HEIGHT = value6;
      const get_default3 = value4.default;
      const get_get2 = get_default3.get;
      const value7 = Reflect.apply(get_get2, get_default3, ["window"]);
      const get_width = value7.width;
      const value8 = get_width / 7;
      exports.FALLBACK_ESTIMATED_WIDTH = value8;
      return void 0;
    }, env);
  }

  return make437(void 0);
};
