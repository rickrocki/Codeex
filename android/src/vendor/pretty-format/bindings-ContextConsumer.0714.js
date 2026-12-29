// Metro 714 · bindings-ContextConsumer
module.exports = function(H) {
  // F715
  function make715(env) {
    return H.capture(function module714(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      return void 0;
    }, env);
  }

  return make715(void 0);
};
