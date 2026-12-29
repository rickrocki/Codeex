// Metro 3027 · appConfig
module.exports = function(H) {
  // F3028
  function make3028(env) {
    return H.capture(function (global, metroRequire, importDefault, importAll, moduleRecord, exports, deps) {
      moduleRecord.exports = { name: 'DshApp', displayName: "Pilot" };
    }, env);
  }

  return make3028(void 0);
};
