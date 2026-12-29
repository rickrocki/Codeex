// Metro 1309 · callback
module.exports = function(H) {
  // F1310
  function make1310(env) {
    return H.capture(function module1309(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.callback = make9960(void 0);
      return void 0;
    }, env);
  }

  // F9960 · callback
  function make9960(env) {
    return H.capture(function callback(arg1) {
      var r0, r1;
      r1 = arg1;
      if (!(typeof r1 === "function")) {
        return r1;
      }
      r0 = {f: null};
      r0.f = r1;
      return r0;
    }, env);
  }

  return make1310(void 0);
};
