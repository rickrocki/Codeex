// Metro 450 · show
module.exports = function(H) {
  // F451
  function make451(env) {
    return H.capture(function module450(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = {show: null};
      value4.show = make5473(void 0);
      exports.default = value4;
      return void 0;
    }, env);
  }

  // F5473 · show
  function make5473(env) {
    return H.capture(function show() {
      return void 0;
    }, env);
  }

  return make451(void 0);
};
