// Metro 1076 · depth
module.exports = function(H) {
  // F1077
  function make1077(env) {
    return H.capture(function module1076(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEPTH_ROLES = void 0;
      exports.depth = void 0;
      const value2 = ["base", "sunken", "under", "card", "float"];
      exports.DEPTH_ROLES = value2;
      const value3 = {dark: null, light: null};
      const value4 = {base: "#151517", sunken: "#1d1d1f", under: "#252528", card: "#2d2d31", float: "#353638"};
      value3.dark = value4;
      const value5 = {base: "#edf4fd", sunken: "#f0f0f3", under: "#e2e2e6", card: "#ffffff", float: "#ffffff"};
      value3.light = value5;
      exports.depth = value3;
      return void 0;
    }, env);
  }

  return make1077(void 0);
};
