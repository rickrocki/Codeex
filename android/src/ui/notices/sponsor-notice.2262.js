// Metro 2262 · sponsor-notice
module.exports = function(H) {
  // F2263
  function make2263(env) {
    return H.capture(function module2262(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 240, height: 240, scales: null, hash: "81c4d7ba57a1403586b3ae4d15c69efa", name: "sponsor-notice", type: "gif"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make2263(void 0);
};
