// Metro 1100 · addCode
module.exports = function(H) {
  // F1101
  function make1101(env) {
    return H.capture(function module1100(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addCode = make8215(void 0);
      return void 0;
    }, env);
  }

  // F8215 · addCode
  function make8215(env) {
    return H.capture(function addCode(arg1, arg2) {
      arg2.code = arg1;
      return arg2;
    }, env);
  }

  return make1101(void 0);
};
