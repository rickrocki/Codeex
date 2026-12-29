// Metro 117 · classPrivateFieldKey
module.exports = function(H) {
  // F118
  function make118(env) {
    return H.capture(function module117(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = 0;
      moduleRecord.exports = make4077(scope);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F4077 · _classPrivateFieldKey
  function make4077(env) {
    return H.capture(function _classPrivateFieldKey(arg1) {
      const value = env[0];
      const value2 = value + 1;
      env[0] = value2;
      const value3 = "__private_" + value;
      const value4 = value3 + "_";
      return value4 + arg1;
    }, env);
  }

  return make118(void 0);
};
