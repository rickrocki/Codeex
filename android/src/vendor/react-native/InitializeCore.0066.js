// Metro 66 · InitializeCore
module.exports = function(H) {
  // F67
  function make67(env) {
    return H.capture(function module66(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_default = imported.default;
      Reflect.apply(get_default, imported, []);
      return void 0;
    }, env);
  }

  return make67(void 0);
};
