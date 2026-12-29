// Metro 2260 · trial-notice
module.exports = function(H) {
  // F2261
  function make2261(env) {
    return H.capture(function module2260(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 240, height: 240, scales: null, hash: "ce24df3f5df1d189d88ef3641e5f1302", name: "trial-notice", type: "gif"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make2261(void 0);
};
