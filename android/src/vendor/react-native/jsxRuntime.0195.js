// Metro 195 · jsxRuntime
module.exports = function(H) {
  // F196
  function make196(env) {
    return H.capture(function module195(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      return void 0;
    }, env);
  }

  return make196(void 0);
};
