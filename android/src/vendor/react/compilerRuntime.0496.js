// Metro 496 · compilerRuntime
module.exports = function(H) {
  // F497
  function make497(env) {
    return H.capture(function module496(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = dependencies[0];
      const imported = metroRequire(value);
      moduleRecord.exports = imported;
      return void 0;
    }, env);
  }

  return make497(void 0);
};
