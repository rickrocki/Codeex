// Metro 233 · bindings-onmessage
module.exports = function(H) {
  // F234
  function make234(env) {
    return H.capture(function module233(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      return void 0;
    }, env);
  }

  return make234(void 0);
};
