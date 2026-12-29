// Metro 52 · React
module.exports = function(H) {
  // F53
  function make53(env) {
    return H.capture(function module52(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      return void 0;
    }, env);
  }

  return make53(void 0);
};
