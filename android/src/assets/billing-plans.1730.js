// Metro 1730 · billing-plans
module.exports = function(H) {
  // F1731
  function make1731(env) {
    return H.capture(function module1730(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/src/assets/network-setup", width: 1536, height: 531, scales: null, hash: "870a92adf12412be73f94b348e877fba", name: "billing-plans", type: "jpg"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1731(void 0);
};
