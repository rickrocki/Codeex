// Metro 2248 · onboarding-phone-icon
module.exports = function(H) {
  // F2249
  function make2249(env) {
    return H.capture(function module2248(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 48, height: 48, scales: null, hash: "fbe00b36bc25b2b3a30e620743020fca", name: "onboarding-phone-icon", type: "png"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make2249(void 0);
};
