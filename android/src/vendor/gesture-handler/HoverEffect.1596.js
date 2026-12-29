// Metro 1596 · HoverEffect
module.exports = function(H) {
  // F1597
  function make1597(env) {
    return H.capture(function module1596(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HoverEffect = void 0;
      const value2 = {};
      value2.NONE = 0;
      value2[0] = "NONE";
      value2.LIFT = 1;
      value2[1] = "LIFT";
      value2.HIGHLIGHT = 2;
      value2[2] = "HIGHLIGHT";
      exports.HoverEffect = value2;
      return void 0;
    }, env);
  }

  return make1597(void 0);
};
