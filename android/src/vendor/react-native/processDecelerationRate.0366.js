// Metro 366 · processDecelerationRate
module.exports = function(H) {
  // F367
  function make367(env) {
    return H.capture(function module366(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      exports.default = make5301(void 0);
      return void 0;
    }, env);
  }

  // F5301 · processDecelerationRate
  function make5301(env) {
    return H.capture(function processDecelerationRate(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = "normal";
      if (!(r1 === r2)) {
        r2 = "fast";
        if (!(r1 === r2)) {
          return r1;
        }
        r0 = 0.9;
        return r0;
      }
      r0 = 0.985;
      return r0;
    }, env);
  }

  return make367(void 0);
};
